import Image from "next/image";
import Link from "next/link";
import { QuickAdd } from "@/components/quick-add";
import { Stars } from "@/components/stars";
import { STYLE_OPTIONS } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import type { ProductWithRating } from "@/lib/queries";

export function ProductCard({
  product,
  priority = false,
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
}: {
  product: ProductWithRating;
  priority?: boolean;
  sizes?: string;
}) {
  const styleLabel =
    STYLE_OPTIONS.find((option) => option.value === product.style)?.label ?? product.style;
  const secondImage = product.images[1] ?? product.images[0];
  const onSale = Boolean(product.compareAtCents && product.compareAtCents > product.priceCents);

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-ivory"
        aria-label={product.name}
      >
        <Image
          src={product.images[0]}
          alt={`${product.name} — ${product.subtitle}`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <Image
          src={secondImage}
          alt=""
          fill
          sizes={sizes}
          aria-hidden
          className="hidden object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100 sm:block"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <div className="flex flex-col gap-1.5">
            {product.bestseller ? (
              <span className="bg-cream/95 px-2.5 py-1 text-[0.55rem] tracking-[0.18em] text-espresso uppercase">
                Most requested
              </span>
            ) : null}
            {onSale ? (
              <span className="bg-oxblood px-2.5 py-1 text-[0.55rem] tracking-[0.18em] text-cream uppercase">
                Archive price
              </span>
            ) : null}
          </div>
          {!product.inStock ? (
            <span className="bg-ink/80 px-2.5 py-1 text-[0.55rem] tracking-[0.18em] text-cream uppercase backdrop-blur">
              Made to order
            </span>
          ) : null}
        </div>
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 max-sm:translate-y-0 max-sm:opacity-100">
          <QuickAdd
            slug={product.slug}
            name={product.name}
            image={product.images[0]}
            priceCents={product.priceCents}
            finish={product.finish}
            leadTime={product.leadTime}
            label="Add to salon"
          />
        </div>
      </Link>

      <div className="mt-4 flex flex-1 items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="label text-[0.58rem] text-stone">{styleLabel}</p>
          <h3 className="mt-1.5 font-display text-[1.3rem] leading-tight">
            <Link href={`/product/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 line-clamp-1 text-[0.76rem] text-stone">{product.subtitle}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[0.82rem] tracking-[0.02em]">{formatPrice(product.priceCents)}</p>
          {onSale && product.compareAtCents ? (
            <p className="text-[0.68rem] text-stone line-through">
              {formatPrice(product.compareAtCents)}
            </p>
          ) : null}
          <div className="mt-1.5 flex justify-end">
            <Stars rating={product.ratingAvg} count={product.reviewCount} showValue size={9} />
          </div>
        </div>
      </div>
    </article>
  );
}
