import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRightIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { getCollections, listProducts } from "@/lib/queries";
import { formatPrice, pluralize } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editions",
  description:
    "Five editions of mirrors by Studio Ayena: antique and heirloom, modern grandeur, cabinet of curiosities, decorative salon and signature luxury.",
};

export default async function CollectionsPage() {
  const [collections, products] = await Promise.all([getCollections(), listProducts()]);

  return (
    <>
      <section className="border-b border-espresso/10 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-6 pt-12 pb-10 md:px-10 md:pt-16 md:pb-14">
          <nav className="flex items-center gap-2 text-[0.62rem] tracking-[0.16em] text-stone uppercase">
            <Link href="/" className="hover:text-ink">
              Studio Ayena
            </Link>
            <span>/</span>
            <span className="text-ink">Editions</span>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="label text-brass">Curated by the house</p>
              <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.4rem,5.2vw,4.2rem)] leading-[0.98]">
                Five houses of reflection
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone">
                We group our mirrors the way a collector would: by temperament rather than by
                category. Each edition is documented, numbered and finished by the same small team.
              </p>
            </div>
            <p className="max-w-sm text-[0.78rem] leading-relaxed text-stone lg:justify-self-end">
              Every piece can be re-proportioned, re-finished or re-imagined as a private
              commission. Nothing in this archive is beyond negotiation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1400px] space-y-14 px-6 py-14 md:space-y-20 md:px-10 md:py-20">
          {collections.map((collection, index) => {
            const editionProducts = products.filter(
              (product) => product.collectionSlug === collection.slug,
            );
            const fromPrice = editionProducts.length
              ? Math.min(...editionProducts.map((product) => product.priceCents))
              : 0;
            return (
              <Reveal key={collection.slug} delay={60}>
                <article
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                    index % 2 === 1 ? "lg:[&>figure]:order-2" : ""
                  }`}
                >
                  <figure className="relative aspect-[5/4] overflow-hidden bg-ivory">
                    <Image
                      src={collection.heroImage}
                      alt={collection.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-[1600ms] ease-out hover:scale-[1.04]"
                    />
                    <figcaption className="absolute bottom-4 left-4 bg-cream/90 px-3 py-1.5 text-[0.55rem] tracking-[0.2em] text-espresso uppercase backdrop-blur">
                      Edition {String(index + 1).padStart(2, "0")} · {collection.tagline}
                    </figcaption>
                  </figure>
                  <div>
                    <p className="label text-brass">{collection.tagline}</p>
                    <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02]">
                      {collection.name}
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
                      {collection.description}
                    </p>
                    <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-t border-espresso/15 pt-6">
                      <div>
                        <dt className="text-[0.58rem] tracking-[0.18em] text-stone uppercase">Pieces</dt>
                        <dd className="mt-1 text-[0.85rem]">
                          {editionProducts.length} {pluralize(editionProducts.length, "mirror")}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.58rem] tracking-[0.18em] text-stone uppercase">From</dt>
                        <dd className="mt-1 text-[0.85rem]">{formatPrice(fromPrice)}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.58rem] tracking-[0.18em] text-stone uppercase">Delivery</dt>
                        <dd className="mt-1 text-[0.85rem]">White glove, worldwide</dd>
                      </div>
                    </dl>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        href={`/shop?collection=${collection.slug}`}
                        className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso"
                      >
                        Explore the edition
                        <ArrowUpRightIcon size={14} />
                      </Link>
                      <Link
                        href="/customize"
                        className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:border-ink"
                      >
                        Commission a version
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-t border-espresso/10 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-6 py-16 text-center md:px-10 md:py-20">
          <p className="label text-brass">The private archive</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.03]">
            Not everything reaches the website
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone">
            Our archive holds several hundred unrestored mirrors — overmantels, pier glasses,
            chevaliers and a few things we cannot identify. Ask to see it.
          </p>
          <Link
            href="/customize#consultation"
            className="mt-7 inline-block bg-ink px-8 py-4 text-[0.68rem] tracking-[0.2em] text-cream uppercase transition hover:bg-espresso"
          >
            Request the archive
          </Link>
        </div>
      </section>
    </>
  );
}
