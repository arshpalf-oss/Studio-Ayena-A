import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, QuoteIcon, SparkIcon, TruckIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Stars } from "@/components/stars";
import { getCatalogStats, getCollections, getFeaturedProducts, getReviewHighlights } from "@/lib/queries";
import { formatDate, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

const photo = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const SERVICES = [
  {
    icon: SparkIcon,
    title: "Gilded by hand",
    body: "Water gilding and hand-antiqued glass, made in our London atelier by twelve artisans.",
  },
  {
    icon: TruckIcon,
    title: "White-glove delivery",
    body: "Two-person placement in 38 countries, with crating, unpacking and removal included.",
  },
  {
    icon: ArrowUpRightIcon,
    title: "Bespoke from scratch",
    body: "Sketch to installation. Any proportion, any finish, any century you would like to live in.",
  },
];

export default async function HomePage() {
  const [collections, featured, testimonials, stats] = await Promise.all([
    getCollections(),
    getFeaturedProducts(8),
    getReviewHighlights(3),
    getCatalogStats(),
  ]);

  const heroImage = photo(15038085, 2200);
  const spotlight = featured[0];

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative flex min-h-[88vh] flex-col justify-end overflow-hidden">
        <Image
          src={heroImage}
          alt="Candlelit salon with an ornate antique gilt mirror"
          fill
          priority
          sizes="100vw"
          className="animate-slow-zoom object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/30" />
        <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-24 pb-14 md:px-10 md:pb-20">
          <div className="max-w-3xl">
            <div className="animate-fade-in flex items-center gap-3 text-cream/70">
              <span className="h-px w-10 bg-cream/50" />
              <span className="label">The Winter Edit · MMXXVI</span>
            </div>
            <h1 className="animate-fade-up mt-7 font-display text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.95] text-cream">
              Mirrors that remember
              <span className="block italic text-brass-soft">grandeur.</span>
            </h1>
            <p className="animate-fade-up mt-7 max-w-xl text-[0.95rem] leading-relaxed text-cream/75 [animation-delay:150ms]">
              Antique frames rescued from estates, modern monuments in brass and blackened steel,
              and commissions drawn for a single wall — hand-finished, delivered under white glove.
            </p>
            <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-3 [animation-delay:300ms]">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-3 bg-cream px-8 py-4 text-[0.68rem] tracking-[0.22em] text-ink uppercase transition-colors hover:bg-brass hover:text-cream"
              >
                Explore the collection
                <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/customize"
                className="inline-flex items-center gap-3 border border-cream/40 px-8 py-4 text-[0.68rem] tracking-[0.22em] text-cream uppercase transition-colors hover:border-cream hover:bg-cream/10"
              >
                Design your own
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-8 border-t border-cream/20 pt-7 md:flex-row md:items-end md:justify-between">
            <dl className="grid grid-cols-2 gap-x-10 gap-y-4 text-cream/80 sm:grid-cols-4">
              {[
                { value: "50 yrs", label: "At the bench" },
                { value: "12", label: "Artisans" },
                { value: "38", label: "Countries served" },
                {
                  value: stats.reviewCount > 0 ? `${stats.averageRating.toFixed(1)}/5` : "New",
                  label: "Client notes",
                },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="font-display text-2xl text-cream">{item.value}</dt>
                  <dd className="mt-1 text-[0.6rem] tracking-[0.2em] text-cream/55 uppercase">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>

            {spotlight ? (
              <Link
                href={`/product/${spotlight.slug}`}
                className="hidden max-w-[330px] items-center gap-4 border border-cream/20 bg-ink/25 p-3 backdrop-blur-sm transition-colors hover:border-cream/50 lg:flex"
              >
                <span className="relative h-[74px] w-[60px] shrink-0 overflow-hidden">
                  <Image src={spotlight.images[0]} alt="" fill sizes="60px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="label block text-[0.55rem] text-cream/50">Currently in the window</span>
                  <span className="mt-1 block truncate font-display text-lg text-cream">
                    {spotlight.name}
                  </span>
                  <span className="text-[0.7rem] text-cream/65">
                    {formatPrice(spotlight.priceCents)}
                  </span>
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {/* ── Marquee strip ──────────────────────────────────────── */}
      <div className="overflow-hidden border-b border-espresso/10 bg-ivory py-3.5">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
          {[0, 1].map((cycle) => (
            <div key={cycle} className="flex items-center gap-10">
              {[
                "Water gilding since 1974",
                "Hand-antiqued mercury glass",
                "Editions of twelve",
                "White-glove worldwide",
                "Commissions drawn to measure",
                "Restoration & re-leafing",
              ].map((item) => (
                <span
                  key={`${cycle}-${item}`}
                  className="flex items-center gap-10 text-[0.62rem] tracking-[0.24em] text-espresso/60 uppercase"
                >
                  {item}
                  <span className="h-1 w-1 rotate-45 bg-brass" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Services ───────────────────────────────────────────── */}
      <section className="border-b border-espresso/10 bg-cream">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-14 md:grid-cols-3 md:px-10 md:py-16">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delay={index * 90} className="flex gap-4">
              <service.icon size={22} className="mt-1 shrink-0 text-brass" />
              <div>
                <h3 className="font-display text-xl leading-tight">{service.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-stone">{service.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Collections ────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
          <Reveal className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
            <div>
              <p className="label text-brass">Editions</p>
              <h2 className="mt-3 max-w-xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.03]">
                Five houses of reflection
              </h2>
            </div>
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 text-[0.68rem] tracking-[0.2em] uppercase"
            >
              <span className="link-underline">View all editions</span>
              <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-12 md:gap-6">
            {collections.slice(0, 2).map((collection, index) => (
              <Reveal
                key={collection.slug}
                delay={index * 100}
                className={index === 0 ? "md:col-span-7" : "md:col-span-5"}
              >
                <Link href={`/shop?collection=${collection.slug}`} className="group block">
                  <div
                    className={`relative overflow-hidden bg-ivory ${
                      index === 0 ? "aspect-[4/3] md:aspect-[16/11]" : "aspect-[4/3] md:aspect-[16/13]"
                    }`}
                  >
                    <Image
                      src={collection.heroImage}
                      alt={collection.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                      <div>
                        <p className="label text-cream/60">{collection.tagline}</p>
                        <h3 className="mt-2 font-display text-3xl text-cream md:text-[2.4rem]">
                          {collection.name}
                        </h3>
                      </div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/50 text-cream transition-all group-hover:bg-cream group-hover:text-ink">
                        <ArrowUpRightIcon size={17} />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}

            {collections.slice(2, 5).map((collection, index) => (
              <Reveal key={collection.slug} delay={index * 90} className="md:col-span-4">
                <Link href={`/shop?collection=${collection.slug}`} className="group flex h-full flex-col">
                  <div className="relative aspect-[5/4] overflow-hidden bg-ivory">
                    <Image
                      src={collection.heroImage}
                      alt={collection.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 pt-4">
                    <div>
                      <h3 className="font-display text-xl leading-tight">{collection.name}</h3>
                      <p className="mt-1 text-[0.75rem] text-stone">{collection.tagline}</p>
                    </div>
                    <ArrowUpRightIcon
                      size={16}
                      className="mt-1.5 shrink-0 text-stone transition-all group-hover:-translate-y-0.5 group-hover:text-brass"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Signature pieces ───────────────────────────────────── */}
      <section className="border-y border-espresso/10 bg-[#f7f2e9]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-24">
          <Reveal className="flex flex-col justify-between gap-5 pb-10 md:flex-row md:items-end">
            <div>
              <p className="label text-brass">The curator&apos;s edit</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.03]">
                Signature pieces
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">
                Eight mirrors we would hang in our own houses. Each one finished, numbered and
                documented before it leaves the bench.
              </p>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 self-start text-[0.68rem] tracking-[0.2em] uppercase md:self-auto"
            >
              <span className="link-underline">Shop all {stats.productCount} mirrors</span>
              <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={(index % 4) * 70}>
                <ProductCard product={product} priority={index < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bespoke ────────────────────────────────────────────── */}
      <section className="bg-espresso text-cream">
        <div className="mx-auto grid max-w-[1400px] items-stretch gap-0 lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-16 md:px-10 md:py-24 lg:pr-16">
            <Reveal>
              <p className="label text-brass-soft">The bespoke studio</p>
              <h2 className="mt-4 max-w-lg font-display text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02]">
                Something that has <span className="italic text-brass-soft">never existed</span>{" "}
                before.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/70">
                Begin with a silhouette, a finish and a wall. Our studio will draw it, price it and
                send a watercolour proof before a single piece of wood is cut. Anything from a
                powder-room oval to a ballroom of nine matching panels.
              </p>
              <ol className="mt-9 space-y-5 border-t border-cream/15 pt-8">
                {[
                  ["01", "Choose a form", "Arch, round, oval, scalloped, trumeau or a shape entirely your own."],
                  ["02", "Refine the finish", "Twenty-four karat leaf, antiqued brass, blackened steel, fumed oak."],
                  ["03", "Approve the proof", "A drawn elevation and material samples arrive by courier."],
                ].map(([number, title, body]) => (
                  <li key={number} className="flex gap-5">
                    <span className="font-display text-lg text-brass-soft">{number}</span>
                    <span>
                      <span className="block text-[0.95rem] text-cream">{title}</span>
                      <span className="mt-1 block text-[0.78rem] leading-relaxed text-cream/55">
                        {body}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  href="/customize"
                  className="inline-flex items-center gap-3 bg-brass px-8 py-4 text-[0.68rem] tracking-[0.22em] text-cream uppercase transition-colors hover:bg-brass-soft hover:text-ink"
                >
                  Begin your commission
                  <ArrowRightIcon size={15} />
                </Link>
                <span className="text-[0.68rem] tracking-[0.12em] text-cream/50 uppercase">
                  From $3,200 · 8–12 weeks
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal className="relative min-h-[420px] lg:min-h-[720px]">
            <Image
              src={photo(5644711, 1600)}
              alt="Arched brass mirror above a marble console"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 max-w-[240px] border border-cream/25 bg-ink/45 p-4 backdrop-blur-sm">
              <p className="label text-[0.55rem] text-cream/55">Private commission</p>
              <p className="mt-2 font-display text-lg leading-snug text-cream">
                &ldquo;A mirror for a staircase that had waited ninety years for one.&rdquo;
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Atelier story ──────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-20 md:px-10 md:py-28 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
              <Image
                src={photo(5974289, 1600)}
                alt="An artisan carving a mirror frame in the Studio Ayena workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-4 -bottom-6 hidden w-[220px] bg-cream p-6 shadow-[0_20px_50px_rgba(28,26,23,0.12)] md:block">
              <p className="font-display text-4xl leading-none text-brass">1974</p>
              <p className="mt-2 text-[0.7rem] leading-relaxed tracking-[0.08em] text-stone uppercase">
                The year Ayena Khan began re-leafing mirrors in a Clerkenwell basement
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="label text-brass">The atelier</p>
            <h2 className="mt-4 max-w-lg font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.03]">
              A bench, a brush and fifty years of patience
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-stone">
              Studio Ayena is still run by the family that founded it, in a converted joinery
              behind a garden square in London. We water-gild in the traditional way: gesso, bole,
              gold, agate. We antique our own glass. We refuse to hurry.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-stone">
              Every mirror leaves with a signed condition report, a care kit and the name of the
              artisan who finished it. If it ever dulls, we will re-leaf it — for as long as we
              exist.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-espresso/15 pt-7">
              {[
                { value: "38", label: "Countries" },
                { value: "12", label: "Artisans" },
                { value: "Lifetime", label: "Restoration" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-display text-2xl">{item.value}</p>
                  <p className="mt-1 text-[0.6rem] tracking-[0.18em] text-stone uppercase">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/atelier"
              className="group mt-9 inline-flex items-center gap-2 text-[0.68rem] tracking-[0.2em] uppercase"
            >
              <span className="link-underline">Inside the atelier</span>
              <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────── */}
      <section className="border-y border-espresso/10 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-24">
          <Reveal className="grid gap-6 pb-12 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="label text-brass">Client notes</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.03]">
                Kept in the family
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Stars rating={stats.averageRating || 5} size={14} />
              <p className="text-[0.7rem] tracking-[0.14em] text-stone uppercase">
                {stats.averageRating ? stats.averageRating.toFixed(1) : "5.0"} average ·{" "}
                {stats.reviewCount} verified notes
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((review, index) => (
              <Reveal key={review.id} delay={index * 90}>
                <figure className="flex h-full flex-col border border-espresso/12 bg-cream p-7">
                  <QuoteIcon size={22} className="text-brass/60" />
                  <Stars rating={review.rating} size={11} className="mt-5" />
                  <h3 className="mt-4 font-display text-xl leading-snug">{review.title}</h3>
                  <blockquote className="mt-3 flex-1 text-[0.82rem] leading-relaxed text-stone">
                    {review.body}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-espresso/10 pt-4">
                    <p className="text-[0.78rem] text-ink">{review.author}</p>
                    <p className="mt-0.5 text-[0.68rem] text-stone">
                      {review.location} · {formatDate(review.createdAt)}
                    </p>
                    <Link
                      href={`/product/${review.productSlug}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[0.65rem] tracking-[0.14em] text-brass uppercase hover:text-ink"
                    >
                      {review.productName}
                      <ArrowUpRightIcon size={12} />
                    </Link>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Press ──────────────────────────────────────────────── */}
      <section className="bg-cream">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-12 gap-y-5 px-6 py-12 md:px-10">
          <span className="label text-[0.58rem] text-stone/70">As seen in</span>
          {["Architectural Digest", "House & Garden", "The World of Interiors", "Cabana", "HTSI"].map(
            (name) => (
              <span key={name} className="font-display text-lg tracking-[0.08em] text-espresso/55">
                {name}
              </span>
            ),
          )}
        </div>
      </section>

      {/* ── Closing CTA ────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <Image
          src={photo(39182029, 2200)}
          alt="Baroque salon with mirrored walls and a grand piano"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative mx-auto max-w-[900px] px-6 py-24 text-center text-cream md:py-32">
          <Reveal>
            <p className="label text-cream/60">Nothing ordinary. Nothing repeated.</p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02]">
              Let us find the mirror your house has been missing.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-cream/70">
              Book a private appointment at the atelier, or a video consultation from wherever you
              are. We will bring archival drawings, glass samples and fifty years of opinions.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 bg-cream px-8 py-4 text-[0.68rem] tracking-[0.22em] text-ink uppercase transition-colors hover:bg-brass hover:text-cream"
              >
                Shop the collection
              </Link>
              <Link
                href="/customize#consultation"
                className="inline-flex items-center gap-3 border border-cream/40 px-8 py-4 text-[0.68rem] tracking-[0.22em] text-cream uppercase transition-colors hover:bg-cream/10"
              >
                Book a consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
