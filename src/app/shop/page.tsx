import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { ActiveFilterChips, ShopFilters, SortSelect } from "@/components/shop-controls";
import { Reveal } from "@/components/reveal";
import { getCollections, listProducts, type ProductFilters } from "@/lib/queries";
import { pluralize } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Shop antique, modern, decorative and bespoke mirrors hand-finished by Studio Ayena. Filter by edition, silhouette, finish and investment.",
};

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

function list(value: string | string[] | undefined): string[] {
  if (!value) return [];
  const values = Array.isArray(value) ? value : [value];
  return values
    .flatMap((entry) => entry.split(","))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function single(value: string | string[] | undefined): string | undefined {
  if (!value) return undefined;
  return Array.isArray(value) ? value[0] : value;
}

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const filters: ProductFilters = {
    collections: list(params.collection),
    styles: list(params.style),
    shapes: list(params.shape),
    finishes: list(params.finish),
    bands: list(params.band),
    q: single(params.q),
    sort: single(params.sort) ?? "featured",
    inStockOnly: single(params.stock) === "1",
  };

  const [collections, products] = await Promise.all([getCollections(), listProducts(filters)]);

  const activeCollection =
    filters.collections?.length === 1
      ? collections.find((collection) => collection.slug === filters.collections?.[0])
      : undefined;

  return (
    <>
      <section className="border-b border-espresso/10 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-6 pt-12 pb-10 md:px-10 md:pt-16 md:pb-14">
          <nav className="flex items-center gap-2 text-[0.62rem] tracking-[0.16em] text-stone uppercase">
            <Link href="/" className="hover:text-ink">
              Studio Ayena
            </Link>
            <span>/</span>
            <span className="text-ink">{activeCollection ? activeCollection.name : "The Collection"}</span>
          </nav>
          <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="label text-brass">
                {activeCollection ? activeCollection.tagline : "Mirrors, 1974 — present"}
              </p>
              <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.3rem,5vw,4rem)] leading-[0.98]">
                {activeCollection ? activeCollection.name : "Mirrors of consequence"}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone">
                {activeCollection
                  ? activeCollection.description
                  : "Every piece hand-finished in our London atelier. Antique frames, modernist silhouettes and commissions that exist only once."}
              </p>
            </div>
            <div className="shrink-0 md:text-right">
              <p className="font-display text-3xl">{products.length}</p>
              <p className="text-[0.62rem] tracking-[0.18em] text-stone uppercase">
                {pluralize(products.length, "mirror")} available
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <ShopFilters collections={collections.map((c) => ({ slug: c.slug, name: c.name }))} />

          <div>
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-espresso/12 pb-4">
              <p className="text-[0.68rem] tracking-[0.16em] text-stone uppercase">
                {products.length > 0
                  ? `${products.length} ${pluralize(products.length, "piece")}`
                  : "No pieces match"}
              </p>
              <SortSelect />
            </div>

            <ActiveFilterChips
              collections={collections.map((c) => ({ slug: c.slug, name: c.name }))}
            />

            {products.length === 0 ? (
              <div className="border border-espresso/12 bg-ivory/60 px-6 py-20 text-center">
                <p className="label text-brass">Nothing yet</p>
                <h2 className="mt-4 font-display text-3xl">The bench is empty of that combination</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone">
                  Try loosening a filter, or ask us to make it. Our bespoke studio works from a
                  sketch, a photograph or a memory.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/shop"
                    className="border border-ink px-6 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-ink hover:text-cream"
                  >
                    Clear filters
                  </Link>
                  <Link
                    href="/customize"
                    className="bg-ink px-6 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso"
                  >
                    Commission a mirror
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-2 md:gap-x-6 lg:grid-cols-3 lg:gap-y-14">
                {products.map((product, index) => (
                  <Reveal key={product.id} delay={(index % 3) * 70}>
                    <ProductCard
                      product={product}
                      priority={index < 3}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 45vw, 30vw"
                    />
                  </Reveal>
                ))}
              </div>
            )}

            <div className="mt-16 border border-espresso/12 bg-ivory/60 px-6 py-8 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <p className="label text-brass">Not quite found</p>
                <p className="mt-2 max-w-md font-display text-xl leading-snug">
                  We can make it, gild it and hang it — to any dimension, in any finish.
                </p>
              </div>
              <Link
                href="/customize"
                className="mt-5 inline-block shrink-0 bg-ink px-6 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-espresso sm:mt-0"
              >
                Start a commission
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
