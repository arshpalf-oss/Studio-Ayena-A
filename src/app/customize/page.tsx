import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BespokeForm } from "@/components/bespoke-form";
import { Customizer } from "@/components/customizer";
import { Reveal } from "@/components/reveal";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Bespoke Mirrors",
  description:
    "Commission a mirror from scratch with Studio Ayena. Choose silhouette, proportions, finish, glass and atelier details — priced live, drawn by hand.",
};

const photo = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const STEPS = [
  {
    number: "01",
    title: "Design in the browser",
    body: "Choose a silhouette, proportions, finish and glass above. The price updates as you go, with no obligation.",
  },
  {
    number: "02",
    title: "A drawn elevation",
    body: "Within five days our studio sends a scale drawing and material samples by courier for your approval.",
  },
  {
    number: "03",
    title: "Made at the bench",
    body: "Eight to twelve weeks of carving, gessoing, gilding and hand-antiquing. You receive progress photographs.",
  },
  {
    number: "04",
    title: "Delivered under white glove",
    body: "Crated, insured and placed by our fitters, with the packaging removed before we leave.",
  },
];

export default function CustomizePage() {
  return (
    <>
      <section className="border-b border-espresso/10 bg-ivory">
        <div className="mx-auto max-w-[1400px] px-6 pt-12 pb-10 md:px-10 md:pt-16 md:pb-14">
          <nav className="flex items-center gap-2 text-[0.62rem] tracking-[0.16em] text-stone uppercase">
            <Link href="/" className="hover:text-ink">
              Studio Ayena
            </Link>
            <span>/</span>
            <span className="text-ink">Bespoke</span>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="label text-brass">Commissioned, not chosen</p>
              <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.4rem,5.2vw,4.2rem)] leading-[0.98]">
                A mirror that has never existed before.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone">
                Begin anywhere. Draw a silhouette, set the proportions, choose a leaf and a glass.
                Every commission is priced live, drawn for approval and made by hand in London —
                from a modest powder-room oval to a nine-panel ballroom scheme.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-5 border-t border-espresso/15 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {[
                { value: "8–12", label: "Weeks at the bench" },
                { value: "Any", label: "Dimension" },
                { value: "50%", label: "Deposit to reserve" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[0.6rem] tracking-[0.16em] text-stone uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-16">
          <Customizer />
        </div>
      </section>

      <section className="border-y border-espresso/10 bg-espresso text-cream">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <Reveal className="relative min-h-[320px] overflow-hidden">
            <Image
              src={photo(30563520, 1600)}
              alt="An artisan carving an ornate mirror frame by hand"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={100} className="flex flex-col justify-center">
            <p className="label text-brass-soft">How a commission works</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02]">
              Four steps, then a lifetime of reflection
            </h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2">
              {STEPS.map((step) => (
                <li key={step.number}>
                  <p className="font-display text-lg text-brass-soft">{step.number}</p>
                  <p className="mt-1.5 text-[0.9rem] text-cream">{step.title}</p>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-cream/55">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-cream/15 pt-6">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-[0.66rem] tracking-[0.16em] text-cream uppercase hover:text-brass-soft"
              >
                Or browse the collection <ArrowRightIcon size={14} />
              </Link>
              <span className="text-[0.66rem] tracking-[0.12em] text-cream/40 uppercase">
                Editions of twelve · Numbered certificates
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="consultation" className="scroll-mt-28 bg-cream">
        <div className="mx-auto grid max-w-[1400px] items-start gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="label text-brass">From scratch</p>
            <h2 className="mt-4 max-w-md font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]">
              If you can describe it, we can gild it.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">
              Some mirrors cannot be configured from a menu — an overmantel for a listed fireplace,
              a run of nine panels for a ballroom, a frame copied from a family photograph. Send us
              the room and we will send back a proposal.
            </p>
            <div className="mt-8 space-y-5 border-t border-espresso/15 pt-7">
              {[
                ["Archival research", "We draw on fifty years of pattern books, French and Venetian archives, and our own salvage store."],
                ["Material samples", "Gold, silver leaf, glass and finish samples posted anywhere in the world before you commit."],
                ["Full-service installation", "Templates, fixings, listed-building advice and fitters who have hung mirrors in castles."],
              ].map(([title, body]) => (
                <div key={title}>
                  <p className="text-[0.88rem]">{title}</p>
                  <p className="mt-1 text-[0.78rem] leading-relaxed text-stone">{body}</p>
                </div>
              ))}
            </div>
            <div className="relative mt-8 hidden aspect-[16/9] overflow-hidden lg:block">
              <Image
                src={photo(37711147, 1400)}
                alt="Ornate console and mirror in a classical interior"
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <BespokeForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
