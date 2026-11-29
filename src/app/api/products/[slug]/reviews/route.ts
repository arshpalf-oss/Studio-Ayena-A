import { eq } from "drizzle-orm";
import { db } from "@/db";
import { ensureSeeded } from "@/db/bootstrap";
import { products, reviews } from "@/db/schema";

export const dynamic = "force-dynamic";

type Body = {
  rating?: unknown;
  author?: unknown;
  location?: unknown;
  title?: unknown;
  body?: unknown;
};

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const payload = (await request.json()) as Body;

    const rating = Math.round(Number(payload.rating));
    const author = text(payload.author, 80);
    const location = text(payload.location, 100);
    const title = text(payload.title, 140);
    const body = text(payload.body, 1600);

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return Response.json({ ok: false, error: "Please choose a rating between 1 and 5." }, { status: 400 });
    }
    if (author.length < 2 || location.length < 2 || title.length < 3 || body.length < 12) {
      return Response.json(
        { ok: false, error: "Please add your name, city, a headline and a few more words." },
        { status: 400 },
      );
    }

    await ensureSeeded();
    const [product] = await db.select({ id: products.id }).from(products).where(eq(products.slug, slug)).limit(1);
    if (!product) {
      return Response.json({ ok: false, error: "Mirror not found." }, { status: 404 });
    }

    await db.insert(reviews).values({
      productId: product.id,
      author,
      location,
      rating,
      title,
      body,
      verified: false,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("review creation failed", error);
    return Response.json({ ok: false, error: "Could not save your note." }, { status: 500 });
  }
}
