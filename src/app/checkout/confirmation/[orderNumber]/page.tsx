import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckIcon, TruckIcon } from "@/components/icons";
import { getOrderWithItems } from "@/lib/queries";
import { formatDate, formatPrice, pluralize } from "@/lib/format";
import { deliveryLabel } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

type PageProps = { params: Promise<{ orderNumber: string }> };

const TIMELINE = [
  { title: "Order confirmed", body: "Your commission is entered in the atelier ledger." },
  { title: "Atelier preparation", body: "Condition report, crating and a named fitter assigned." },
  { title: "Delivery booked", body: "We call to agree a two-hour window with you." },
  { title: "Placed, unpacked, removed", body: "Hung, levelled and all packaging taken away." },
];

export default async function ConfirmationPage({ params }: PageProps) {
  const { orderNumber } = await params;
  const result = await getOrderWithItems(orderNumber);
  if (!result) notFound();

  const { order, items } = result;

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-[1100px] px-6 py-14 md:px-10 md:py-20">
        <div className="border border-espresso/12 bg-ivory/60 p-8 text-center md:p-12">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-olive/50 text-olive">
            <CheckIcon size={24} />
          </span>
          <p className="label mt-5 text-brass">Order {order.orderNumber}</p>
          <h1 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.02]">
            Thank you, {order.firstName}.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone">
            Your order is confirmed and a receipt is on its way to {order.email}. Our studio will be
            in touch within one business day to confirm{" "}
            {items.length === 1 ? "delivery" : "deliveries"} and answer any questions.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="bg-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso"
            >
              Continue browsing
            </Link>
            <Link
              href="/customize"
              className="border border-ink px-7 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-ink hover:text-cream"
            >
              Commission another
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div>
            <h2 className="font-display text-2xl">Your pieces</h2>
            <ul className="mt-4 divide-y divide-espresso/12 border-y border-espresso/12">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4">
                  <div className="relative h-[104px] w-[82px] shrink-0 overflow-hidden bg-ivory">
                    <Image src={item.image} alt={item.name} fill sizes="82px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-display text-lg leading-tight">
                        {item.isCustom ? (
                          item.name
                        ) : (
                          <Link href={`/product/${item.slug}`} className="hover:text-brass">
                            {item.name}
                          </Link>
                        )}
                      </p>
                      <p className="shrink-0 text-[0.8rem]">
                        {formatPrice(item.priceCents * item.quantity)}
                      </p>
                    </div>
                    <ul className="mt-1 space-y-0.5">
                      {item.options.map((option) => (
                        <li key={option.label} className="text-[0.7rem] text-stone">
                          {option.label}: {option.value}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-1 text-[0.68rem] text-stone">Quantity {item.quantity}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-display text-2xl">What happens next</h2>
            <ol className="mt-4 space-y-5">
              {TIMELINE.map((entry, index) => (
                <li key={entry.title} className="flex gap-4">
                  <span
                    className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[0.6rem] ${
                      index === 0 ? "border-olive bg-olive text-cream" : "border-espresso/25 text-stone"
                    }`}
                  >
                    {index === 0 ? <CheckIcon size={11} /> : index + 1}
                  </span>
                  <span>
                    <span className="block text-[0.86rem]">{entry.title}</span>
                    <span className="mt-0.5 block text-[0.76rem] text-stone">{entry.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <aside>
            <div className="border border-espresso/12 bg-ivory/60 p-6">
              <h2 className="font-display text-xl">Order summary</h2>
              <p className="mt-1 text-[0.68rem] text-stone">
                Placed {formatDate(order.createdAt)} · {items.length}{" "}
                {pluralize(items.length, "piece")}
              </p>
              <dl className="mt-4 space-y-2 border-t border-espresso/12 pt-4 text-[0.78rem]">
                <div className="flex justify-between">
                  <dt className="text-stone">Subtotal</dt>
                  <dd>{formatPrice(order.subtotalCents)}</dd>
                </div>
                {order.promoCode ? (
                  <div className="flex justify-between text-olive">
                    <dt>Credit · {order.promoCode}</dt>
                    <dd>
                      −
                      {formatPrice(
                        order.subtotalCents + order.shippingCents + order.taxCents - order.totalCents,
                      )}
                    </dd>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <dt className="text-stone">Delivery</dt>
                  <dd>
                    {order.shippingCents === 0 ? "Complimentary" : formatPrice(order.shippingCents)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-stone">Tax</dt>
                  <dd>{formatPrice(order.taxCents)}</dd>
                </div>
                <div className="mt-2 flex items-end justify-between border-t border-espresso/12 pt-3">
                  <dt className="text-[0.62rem] tracking-[0.16em] uppercase">Total paid</dt>
                  <dd className="font-display text-2xl">{formatPrice(order.totalCents)}</dd>
                </div>
              </dl>

              <div className="mt-5 space-y-3 border-t border-espresso/12 pt-4 text-[0.76rem]">
                <div>
                  <p className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">Delivery method</p>
                  <p className="mt-1 flex items-start gap-2">
                    <TruckIcon size={15} className="mt-0.5 shrink-0 text-brass" />
                    {deliveryLabel(order.deliveryMethod)}
                  </p>
                </div>
                <div>
                  <p className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">Address</p>
                  <p className="mt-1 leading-relaxed text-stone">
                    {order.firstName} {order.lastName}
                    <br />
                    {order.address}
                    <br />
                    {order.city}
                    {order.region ? `, ${order.region}` : ""} {order.postalCode}
                    <br />
                    {order.country}
                  </p>
                </div>
                {order.giftNote ? (
                  <div>
                    <p className="text-[0.58rem] tracking-[0.16em] text-stone uppercase">Instructions</p>
                    <p className="mt-1 leading-relaxed text-stone">{order.giftNote}</p>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="mt-4 border border-espresso/12 p-6 text-[0.76rem] leading-relaxed text-stone">
              <p className="label mb-2 text-brass">Need to change something?</p>
              <p>
                Call the studio on +44 (0)20 7946 0812 or reply to your confirmation email, quoting
                order {order.orderNumber}. We can usually amend delivery details for 48 hours.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
