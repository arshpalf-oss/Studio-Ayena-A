import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/bootstrap";
import { orderItems, orders, products } from "@/db/schema";
import { DELIVERY_METHODS } from "@/lib/catalog";
import { calculateTotals, generateOrderNumber } from "@/lib/pricing";

export const dynamic = "force-dynamic";

type IncomingItem = {
  slug?: unknown;
  name?: unknown;
  image?: unknown;
  priceCents?: unknown;
  quantity?: unknown;
  options?: unknown;
  isCustom?: unknown;
};

type IncomingBody = {
  customer?: Record<string, unknown>;
  deliveryMethod?: unknown;
  giftNote?: unknown;
  promoCode?: unknown;
  items?: unknown;
};

function text(value: unknown, max = 240): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as IncomingBody;
    const customer = body.customer ?? {};

    const email = text(customer.email, 160).toLowerCase();
    const firstName = text(customer.firstName, 80);
    const lastName = text(customer.lastName, 80);
    const address = text(customer.address, 240);
    const city = text(customer.city, 120);
    const postalCode = text(customer.postalCode, 32);
    const country = text(customer.country, 120);
    const region = text(customer.region, 120);
    const phone = text(customer.phone, 60);
    const giftNote = text(body.giftNote, 600);
    const promoCode = text(body.promoCode, 40).toUpperCase();
    const deliveryMethod = text(body.deliveryMethod, 40) || "white-glove";

    if (!firstName || !lastName || !isEmail(email)) {
      return Response.json({ ok: false, error: "Please check your name and email address." }, { status: 400 });
    }
    if (!address || !city || !postalCode || !country) {
      return Response.json({ ok: false, error: "A complete delivery address is required." }, { status: 400 });
    }
    if (!DELIVERY_METHODS.some((method) => method.id === deliveryMethod)) {
      return Response.json({ ok: false, error: "Unknown delivery method." }, { status: 400 });
    }

    const rawItems = Array.isArray(body.items) ? (body.items as IncomingItem[]) : [];
    if (rawItems.length === 0) {
      return Response.json({ ok: false, error: "Your bag is empty." }, { status: 400 });
    }

    const parsed = rawItems
      .map((item) => ({
        slug: text(item.slug, 160),
        name: text(item.name, 200),
        image: text(item.image, 800),
        priceCents: Number(item.priceCents),
        quantity: Math.min(20, Math.max(1, Math.round(Number(item.quantity) || 1))),
        isCustom: item.isCustom === true,
        options: Array.isArray(item.options)
          ? (item.options as { label?: unknown; value?: unknown }[])
              .slice(0, 8)
              .map((option) => ({
                label: text(option.label, 60),
                value: text(option.value, 240),
              }))
              .filter((option) => option.label && option.value)
          : [],
      }))
      .filter((item) => item.slug && item.name && Number.isFinite(item.priceCents));

    if (parsed.length === 0) {
      return Response.json({ ok: false, error: "We could not read the items in your bag." }, { status: 400 });
    }

    await ensureSeeded();

    const slugs = Array.from(new Set(parsed.filter((item) => !item.isCustom).map((item) => item.slug)));
    const catalogRows = slugs.length
      ? await db
          .select({ id: products.id, slug: products.slug, priceCents: products.priceCents })
          .from(products)
          .where(inArray(products.slug, slugs))
      : [];
    const catalog = new Map(catalogRows.map((row) => [row.slug, row]));

    // Server-side price validation: catalogue pieces must sit within the base
    // price plus a generous allowance for glass and installation upgrades.
    const validated = parsed.map((item) => {
      if (item.isCustom) {
        return {
          ...item,
          productId: null as number | null,
          priceCents: Math.min(5_000_000, Math.max(250_000, Math.round(item.priceCents))),
        };
      }
      const product = catalog.get(item.slug);
      if (!product) {
        return {
          ...item,
          productId: null as number | null,
          priceCents: Math.min(2_000_000, Math.max(100_000, Math.round(item.priceCents))),
        };
      }
      const maxAllowed = product.priceCents + 150_000;
      const price = Math.min(maxAllowed, Math.max(product.priceCents, Math.round(item.priceCents)));
      return { ...item, productId: product.id as number | null, priceCents: price };
    });

    const subtotalCents = validated.reduce((total, item) => total + item.priceCents * item.quantity, 0);
    const totals = calculateTotals(subtotalCents, deliveryMethod, promoCode);
    const orderNumber = generateOrderNumber();

    const insertedOrder = await db.transaction(async (tx) => {
      const [order] = await tx
        .insert(orders)
        .values({
          orderNumber,
          email,
          firstName,
          lastName,
          phone,
          address,
          city,
          region,
          postalCode,
          country,
          deliveryMethod,
          giftNote,
          promoCode,
          subtotalCents: totals.subtotalCents,
          shippingCents: totals.shippingCents,
          taxCents: totals.taxCents,
          totalCents: totals.totalCents,
          status: "confirmed",
        })
        .returning({ id: orders.id, orderNumber: orders.orderNumber });

      await tx.insert(orderItems).values(
        validated.map((item) => ({
          orderId: order.id,
          productId: item.productId,
          slug: item.slug,
          name: item.name,
          image: item.image,
          priceCents: item.priceCents,
          quantity: item.quantity,
          options: item.options,
          isCustom: item.isCustom,
        })),
      );

      return order;
    });

    return Response.json({ ok: true, orderNumber: insertedOrder.orderNumber });
  } catch (error) {
    console.error("order creation failed", error);
    return Response.json(
      { ok: false, error: "We could not place this order. Please try again." },
      { status: 500 },
    );
  }
}
