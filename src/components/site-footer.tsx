import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { ArrowUpRightIcon } from "@/components/icons";

const LINK_GROUPS = [
  {
    title: "The Collection",
    links: [
      { label: "All mirrors", href: "/shop" },
      { label: "Antique & Heirloom", href: "/shop?collection=heirloom" },
      { label: "Modern Grandeur", href: "/shop?collection=modern-grandeur" },
      { label: "Cabinet of Curiosities", href: "/shop?collection=cabinet-of-curiosities" },
      { label: "Signature Luxury", href: "/shop?collection=house-of-ayena" },
    ],
  },
  {
    title: "The Atelier",
    links: [
      { label: "Our story", href: "/atelier" },
      { label: "Bespoke commissions", href: "/customize" },
      { label: "Gilding & restoration", href: "/atelier#craft" },
      { label: "Editions", href: "/collections" },
      { label: "Trade & designers", href: "/atelier#trade" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Delivery & installation", href: "/atelier#care" },
      { label: "Care for antique glass", href: "/atelier#care" },
      { label: "Returns & condition reports", href: "/atelier#care" },
      { label: "Book a consultation", href: "/customize#consultation" },
      { label: "Contact the studio", href: "/atelier#contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/60 to-transparent" />
      <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-10 md:px-10 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <p className="font-display text-[1.6rem] tracking-[0.2em] uppercase">Studio Ayena</p>
            <p className="mt-1 text-[0.58rem] tracking-[0.32em] text-cream/50 uppercase">
              Mirror Atelier · London · Est. 1974
            </p>
            <p className="mt-6 text-sm leading-relaxed text-cream/65">
              Hand-gilded mirrors for houses with history. Antique, modernist and entirely bespoke —
              made by twelve artisans in our London atelier and delivered under white glove.
            </p>
            <div className="mt-8 max-w-[320px]">
              <p className="label mb-3 text-cream/45">The Ayena Letter</p>
              <NewsletterForm variant="dark" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="label mb-5 text-cream/45">{group.title}</p>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="link-underline text-sm text-cream/70 transition-colors hover:text-cream"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-cream/12 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.65rem] tracking-[0.16em] text-cream/45 uppercase">
            <span>© {new Date().getFullYear()} Studio Ayena Ltd.</span>
            <Link href="/atelier#care" className="hover:text-cream">
              Terms
            </Link>
            <Link href="/atelier#care" className="hover:text-cream">
              Privacy
            </Link>
            <span>Visa · Mastercard · Amex · Bank transfer</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[0.65rem] tracking-[0.16em] text-cream/45 uppercase">
            <span>Instagram</span>
            <span>Pinterest</span>
            <Link href="/customize" className="inline-flex items-center gap-1 text-cream hover:text-brass-soft">
              Commission <ArrowUpRightIcon size={13} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
