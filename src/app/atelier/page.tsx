import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Accordion } from "@/components/accordion";
import { Reveal } from "@/components/reveal";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "The Atelier",
  description:
    "Inside Studio Ayena: fifty years of water gilding, hand-antiqued glass and mirror restoration in London. Delivery, care and trade services.",
};

const photo = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const DISCIPLINES = [
  {
    number: "01",
    title: "Gesso & bole",
    body: "Seven coats of rabbit-skin gesso, sanded by hand, then red bole. This is why our gilding has depth rather than glare.",
  },
  {
    number: "02",
    title: "Water gilding",
    body: "23.75k gold leaf laid with a tip and burnished with agate. The only technique that yields a true antique finish.",
  },
  {
    number: "03",
    title: "Antiquing glass",
    body: "Our own bath and wash process clouds and speckles plate glass without compromising its structural integrity.",
  },
  {
    number: "04",
    title: "Joinery & carving",
    body: "Limewood, oak and tulipwood, carved on the bench and joined with traditional mortise work. No MDF, ever.",
  },
];

export default function AtelierPage() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-end overflow-hidden">
        <Image
          src={photo(34142778, 2200)}
          alt="An artisan carving a frame in the Studio Ayena workshop"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[1400px] px-6 pt-24 pb-12 md:px-10 md:pb-16">
          <p className="label text-cream/65">Since 1974</p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-cream">
            Fifty years at the bench
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/70">
            A converted joinery behind a London garden square, twelve artisans, and a refusal to
            hurry. Gesso, gold, glass and patience.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="label text-brass">The house</p>
            <h2 className="mt-4 max-w-md font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]">
              Started with one mirror and a bad ceiling
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone">
              <p>
                Ayena Khan began in 1974 by re-leafing a water-damaged overmantel she could not
                afford to replace. Word travelled through the terraces of Clerkenwell, then through
                the houses those terraces belonged to.
              </p>
              <p>
                Half a century later her granddaughter runs the studio with the same rule: nothing
                leaves the bench until it looks as though it has always existed. We use hide glue,
                rabbit-skin gesso and real gold. We antique our own glass. We keep a salvage store
                of original frames for clients who want history rather than a reproduction.
              </p>
              <p>
                We have hung mirrors in a lighthouse, a castle in Istria, a private club in New
                York and one very small flat in Paris where the mirror was wider than the door —
                we took the door off.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-espresso/15 pt-7">
              {[
                { value: "1974", label: "Founded" },
                { value: "38", label: "Countries" },
                { value: "Lifetime", label: "Restoration" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[0.6rem] tracking-[0.18em] text-stone uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100} className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden bg-ivory">
              <Image
                src={photo(19208265, 1400)}
                alt="Carving detail in the workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden bg-ivory">
              <Image
                src={photo(3685895, 900)}
                alt="A craftsman at work"
                fill
                sizes="(max-width: 1024px) 50vw, 27vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden bg-ivory">
              <Image
                src={photo(20559523, 900)}
                alt="Detail of a gilded mirror frame"
                fill
                sizes="(max-width: 1024px) 50vw, 27vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section id="craft" className="border-y border-espresso/10 bg-ivory scroll-mt-28">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
          <Reveal className="max-w-2xl">
            <p className="label text-brass">Craft</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]">
              Four disciplines, no shortcuts
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Every mirror passes through four sets of hands before it is photographed. This is why
              a Studio Ayena piece looks different in a room than it does on a screen.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINES.map((item, index) => (
              <Reveal key={item.number} delay={index * 80}>
                <p className="font-display text-2xl text-brass">{item.number}</p>
                <h3 className="mt-3 font-display text-xl">{item.title}</h3>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-stone">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="care" className="bg-cream scroll-mt-28">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 md:px-10 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="label text-brass">Client care</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]">
              Everything after the sale
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone">
              We look after mirrors for decades. Delivery, installation, restoration, insurance
              paperwork and advice on listed buildings — all handled by the studio, not a call
              centre.
            </p>
            <div id="contact" className="mt-8 border-t border-espresso/15 pt-6 text-[0.82rem] leading-relaxed">
              <p className="label mb-3 text-[0.58rem] text-stone">The studio</p>
              <p>Studio Ayena</p>
              <p className="text-stone">14 Sekforde Street, London EC1R 0HD</p>
              <p className="mt-3 text-stone">+44 (0)20 7946 0812</p>
              <p className="text-stone">clients@studioayena.com</p>
              <p className="mt-3 text-[0.72rem] text-stone">
                Monday to Friday, 9am – 6pm. Private appointments on Saturdays.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Accordion
              defaultOpen={0}
              items={[
                {
                  title: "Delivery & white-glove installation",
                  content: (
                    <div className="space-y-2">
                      <p>
                        White-glove delivery is complimentary on orders above $5,000 and includes
                        crating, two-person placement and removal of all packaging.
                      </p>
                      <p>
                        Atelier installation can be added at checkout for $390. Our fitters carry
                        template material, masonry and plaster fixings, and can advise on listed
                        interiors.
                      </p>
                      <p>
                        International delivery is insured door-to-door and cleared by our concierge,
                        usually within one business day of quotation.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Care for gilded and antique mirrors",
                  content: (
                    <div className="space-y-2">
                      <p>
                        Dust frames with a dry, soft brush — never a damp cloth, which will lift
                        bole and gold. Glass should be cleaned with a little distilled water on a
                        microfibre cloth, sprayed onto the cloth rather than the glass.
                      </p>
                      <p>
                        Keep mirrors out of direct, prolonged sunlight and away from radiators; rapid
                        humidity change is the only real enemy of antique plate.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Returns & condition reports",
                  content: (
                    <div className="space-y-2">
                      <p>
                        Every mirror travels with a signed condition report and photographs. If
                        anything differs on arrival, notify us within 48 hours and we will collect,
                        repair or replace at our cost.
                      </p>
                      <p>
                        Made-to-order and bespoke commissions are non-returnable once the drawing is
                        approved, though we will always work to resolve a concern.
                      </p>
                    </div>
                  ),
                },
                {
                  title: "Restoration of your own mirror",
                  content: (
                    <p>
                      We restore client-owned mirrors, from re-leafing a chipped crest to
                      re-silvering a nineteenth-century plate. Send photographs and dimensions for
                      an estimate; collection can be arranged within the UK and EU.
                    </p>
                  ),
                },
                {
                  title: "Insurance & valuations",
                  content: (
                    <p>
                      We provide replacement valuations for insurance purposes, including bespoke
                      commissions, for a nominal fee. Allow five working days for a written
                      valuation with photographs.
                    </p>
                  ),
                },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section id="trade" className="border-t border-espresso/10 bg-espresso text-cream scroll-mt-28">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-16 md:px-10 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <Reveal>
            <p className="label text-brass-soft">Trade & designers</p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.02]">
              A studio behind your studio
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/65">
              We work with interior designers, architects and estates on schemes from a single
              dressing mirror to complete mirrored panelling. Trade terms, CAD elevations, sample
              libraries and discreet delivery.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/customize#consultation"
                className="inline-flex items-center gap-2 bg-brass px-6 py-3.5 text-[0.66rem] tracking-[0.18em] text-cream uppercase transition hover:bg-brass-soft hover:text-ink"
              >
                Open a trade account
              </Link>
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 border border-cream/35 px-6 py-3.5 text-[0.66rem] tracking-[0.18em] uppercase transition hover:bg-cream/10"
              >
                View the editions <ArrowRightIcon size={14} />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={photo(39182029, 1400)}
              alt="A mirrored baroque salon"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
