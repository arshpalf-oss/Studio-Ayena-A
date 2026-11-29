import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Accordion } from "@/components/accordion";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { ProductPurchase } from "@/components/product-purchase";
import { Reveal } from "@/components/reveal";
import { ReviewForm } from "@/components/review-form";
import { Stars } from "@/components/stars";
import { STYLE_OPTIONS } from "@/lib/catalog";
import { formatDate, formatPrice, pluralize } from "@/lib/format";
import { getProduct, getProductReviews, getRelatedProducts } from "@/lib/queries";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Mirror not found" };
  return {
    title: product.name,
    description: product.subtitle,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [reviews, related] = await Promise.all([
    getProductReviews(product.id),
    getRelatedProducts(product.collectionSlug, product.slug, 3),
  ]);

  const styleLabel =
    STYLE_OPTIONS.find((option) => option.value === product.style)?.label ?? product.style;
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((review) => review.rating === star).length,
  }));
  const totalReviews = reviews.length;

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-6 pt-7 md:px-10">
        <nav className="flex flex-wrap items-center gap-2 text-[0.62rem] tracking-[0.14em] text-stone uppercase">
          <Link href="/" className="hover:text-ink">
            Studio Ayena
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-ink">
            The Collection
          </Link>
          <span>/</span>
          <Link href={`/shop?collection=${product.collectionSlug}`} className="hover:text-ink">
            {styleLabel}
          </Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto max-w-[1400px] px-6 py-8 md:px-10 md:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <ProductGallery images={product.images} name={product.name} subtitle={product.subtitle} />
            <div className="mt-4 hidden items-center justify-between border-t border-espresso/10 pt-3 text-[0.62rem] tracking-[0.14em] text-stone uppercase lg:flex">
              <span>Hand-finished in London</span>
              <span>{product.era}</span>
              <span>Signed condition report</span>
            </div>
          </div>

          <div className="lg:sticky lg:top-[124px] lg:self-start">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/shop?collection=${product.collectionSlug}`}
                className="label text-brass hover:text-ink"
              >
                {styleLabel}
              </Link>
              {product.bestseller ? (
                <span className="border border-brass/50 px-2 py-0.5 text-[0.55rem] tracking-[0.18em] text-brass uppercase">
                  Most requested
                </span>
              ) : null}
              {!product.inStock ? (
                <span className="bg-ivory px-2 py-0.5 text-[0.55rem] tracking-[0.18em] text-espresso uppercase">
                  Made to order
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.02]">
              {product.name}
            </h1>
            <p className="mt-2 font-display text-lg text-stone italic">{product.subtitle}</p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Stars rating={product.ratingAvg} size={12} showValue count={product.reviewCount} />
              <a
                href="#reviews"
                className="text-[0.66rem] tracking-[0.14em] text-stone uppercase underline underline-offset-4 hover:text-ink"
              >
                Read {totalReviews} {pluralize(totalReviews, "note")}
              </a>
            </div>

            <p className="mt-5 max-w-lg text-[0.9rem] leading-relaxed text-espresso/85">
              {product.description}
            </p>

            <div className="mt-7 border-t border-espresso/12 pt-7">
              <ProductPurchase
                slug={product.slug}
                name={product.name}
                image={product.images[0]}
                priceCents={product.priceCents}
                compareAtCents={product.compareAtCents}
                finish={product.finish}
                glass={product.glass}
                leadTime={product.leadTime}
                inStock={product.inStock}
              />
            </div>

            <div className="mt-8">
              <Accordion
                defaultOpen={0}
                items={[
                  {
                    title: "Dimensions & materials",
                    content: (
                      <dl className="space-y-2">
                        <div className="flex justify-between gap-6">
                          <dt>Dimensions</dt>
                          <dd className="text-right text-espresso">{product.dimensions}</dd>
                        </div>
                        <div className="flex justify-between gap-6">
                          <dt>Weight</dt>
                          <dd className="text-right text-espresso">{product.weight}</dd>
                        </div>
                        <div className="flex justify-between gap-6">
                          <dt>Frame</dt>
                          <dd className="text-right text-espresso">{product.frameMaterial}</dd>
                        </div>
                        <div className="flex justify-between gap-6">
                          <dt>Glass</dt>
                          <dd className="text-right text-espresso">{product.glass}</dd>
                        </div>
                        <div className="flex justify-between gap-6">
                          <dt>Finish</dt>
                          <dd className="text-right text-espresso">{product.finish}</dd>
                        </div>
                      </dl>
                    ),
                  },
                  {
                    title: "Craft & provenance",
                    content: (
                      <div className="space-y-3">
                        <p>{product.story}</p>
                        <p className="text-espresso">
                          <span className="text-stone">Reference: </span>
                          {product.era}
                        </p>
                      </div>
                    ),
                  },
                  {
                    title: "Delivery & installation",
                    content: (
                      <div className="space-y-2">
                        <p>{product.leadTime}.</p>
                        <p>
                          White-glove delivery with two-person placement and packaging removal is
                          complimentary on orders above $5,000. Atelier installation can be added at
                          checkout for {formatPrice(39000)}.
                        </p>
                        <p>
                          International delivery is cleared and quoted by our concierge within one
                          business day.
                        </p>
                      </div>
                    ),
                  },
                  {
                    title: "Care & restoration",
                    content: (
                      <p>
                        Dust with a dry, soft cloth only — never a spray directly onto glass. Gilded
                        frames should be touched as little as possible; the patina is the point. We
                        offer lifetime re-leafing and re-silvering to every client.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-espresso/10 bg-ivory">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-[5/4] overflow-hidden bg-cream">
            <Image
              src={product.images[2] ?? product.images[0]}
              alt={`${product.name} in situ`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="label text-brass">From the bench</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.04]">
              The making of the {product.name}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">{product.story}</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-espresso/15 pt-7">
              <div>
                <dt className="text-[0.6rem] tracking-[0.18em] text-stone uppercase">Period</dt>
                <dd className="mt-1.5 text-[0.85rem]">{product.era}</dd>
              </div>
              <div>
                <dt className="text-[0.6rem] tracking-[0.18em] text-stone uppercase">Finish</dt>
                <dd className="mt-1.5 text-[0.85rem]">{product.finish}</dd>
              </div>
              <div>
                <dt className="text-[0.6rem] tracking-[0.18em] text-stone uppercase">Dimensions</dt>
                <dd className="mt-1.5 text-[0.85rem]">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="text-[0.6rem] tracking-[0.18em] text-stone uppercase">Lead time</dt>
                <dd className="mt-1.5 text-[0.85rem]">{product.leadTime}</dd>
              </div>
            </dl>
            <Link
              href="/atelier"
              className="group mt-8 inline-flex items-center gap-2 text-[0.66rem] tracking-[0.16em] uppercase"
            >
              <span className="link-underline">Visit the atelier</span>
              <ArrowUpRightIcon size={14} className="transition-transform group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="reviews" className="bg-cream scroll-mt-28">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[320px_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-[124px] lg:self-start">
              <p className="label text-brass">Client ledger</p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.02]">
                Notes from the houses
              </h2>
              <div className="mt-6 flex items-end gap-4 border-b border-espresso/12 pb-6">
                <p className="font-display text-5xl leading-none">
                  {product.ratingAvg ? product.ratingAvg.toFixed(1) : "—"}
                </p>
                <div className="pb-1">
                  <Stars rating={product.ratingAvg} size={13} />
                  <p className="mt-1.5 text-[0.68rem] tracking-[0.1em] text-stone uppercase">
                    {totalReviews} verified {pluralize(totalReviews, "note")}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2">
                {distribution.map((row) => {
                  const percent = totalReviews ? Math.round((row.count / totalReviews) * 100) : 0;
                  return (
                    <div key={row.star} className="flex items-center gap-3">
                      <span className="w-8 text-[0.68rem] text-stone">{row.star} ★</span>
                      <span className="h-[5px] flex-1 bg-espresso/10">
                        <span
                          className="block h-full bg-brass"
                          style={{ width: `${percent}%` }}
                        />
                      </span>
                      <span className="w-6 text-right text-[0.66rem] text-stone">{row.count}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-7">
                <ReviewForm slug={product.slug} />
              </div>
            </div>

            <div>
              {reviews.length === 0 ? (
                <p className="text-sm text-stone">
                  No notes yet — be the first to tell us how it lives in your house.
                </p>
              ) : (
                <ul className="divide-y divide-espresso/12">
                  {reviews.map((review) => (
                    <li key={review.id} className="py-6 first:pt-0">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <Stars rating={review.rating} size={12} />
                        <span className="text-[0.64rem] tracking-[0.1em] text-stone uppercase">
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl leading-snug">{review.title}</h3>
                      <p className="mt-2 max-w-2xl text-[0.85rem] leading-relaxed text-stone">
                        {review.body}
                      </p>
                      <p className="mt-3 flex flex-wrap items-center gap-2 text-[0.7rem] text-espresso">
                        {review.author}
                        <span className="text-stone">· {review.location}</span>
                        {review.verified ? (
                          <span className="border border-olive/40 px-1.5 py-0.5 text-[0.55rem] tracking-[0.12em] text-olive uppercase">
                            Verified client
                          </span>
                        ) : null}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-espresso/10 bg-[#f7f2e9]">
          <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-20">
            <div className="flex items-end justify-between gap-6 pb-8">
              <div>
                <p className="label text-brass">Also in this edition</p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.03]">
                  You may also consider
                </h2>
              </div>
              <Link
                href={`/shop?collection=${product.collectionSlug}`}
                className="group hidden items-center gap-2 text-[0.66rem] tracking-[0.16em] uppercase sm:inline-flex"
              >
                <span className="link-underline">View edition</span>
                <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-6">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 80}>
                  <ProductCard
                    product={item}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 45vw, 30vw"
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
