"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { useCart } from "@/lib/cart";

const NAV = [
  { href: "/shop", label: "The Collection" },
  { href: "/collections", label: "Editions" },
  { href: "/customize", label: "Bespoke" },
  { href: "/atelier", label: "The Atelier" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, openCart, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-cream/75">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-8 px-6 py-2.5 text-[0.65rem] tracking-[0.2em] uppercase">
          <span className="hidden md:inline">Complimentary white-glove delivery above $5,000</span>
          <span className="hidden h-3 w-px bg-cream/25 md:inline" />
          <span>Hand-gilded in our atelier since 1974</span>
          <span className="hidden h-3 w-px bg-cream/25 md:inline" />
          <span className="hidden md:inline">
            <Link href="/customize" className="link-underline">
              Bespoke commissions open
            </Link>
          </span>
        </div>
      </div>

      <div
        className={`border-b transition-all duration-500 ${
          scrolled
            ? "border-espresso/12 bg-cream/95 shadow-[0_6px_30px_rgba(28,26,23,0.06)] backdrop-blur-md"
            : "border-transparent bg-cream"
        }`}
      >
        <div className="mx-auto flex h-[70px] max-w-[1400px] items-center justify-between gap-4 px-5 md:h-[82px] md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="-ml-1 grid h-9 w-9 place-items-center text-ink transition hover:text-brass lg:hidden"
            >
              <MenuIcon />
            </button>
            <Link href="/" className="group flex flex-col leading-none">
              <span className="font-display text-[1.35rem] tracking-[0.2em] uppercase transition-colors group-hover:text-brass md:text-[1.6rem]">
                Studio Ayena
              </span>
              <span className="mt-1 text-[0.53rem] tracking-[0.32em] text-stone uppercase md:text-[0.58rem]">
                Mirror Atelier · Est. 1974
              </span>
            </Link>
          </div>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive(item.href)}
                className={`link-underline text-[0.7rem] tracking-[0.2em] uppercase transition-colors hover:text-brass ${
                  isActive(item.href) ? "text-ink" : "text-espresso/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 md:gap-3">
            <Link
              href="/shop"
              aria-label="Search the collection"
              className="grid h-9 w-9 place-items-center text-ink transition hover:text-brass"
            >
              <SearchIcon size={18} />
            </Link>
            <Link
              href="/customize"
              className="hidden border border-ink px-5 py-2.5 text-[0.65rem] tracking-[0.2em] uppercase transition-colors hover:bg-ink hover:text-cream xl:inline-block"
            >
              Design your own
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label="Open cart"
              className="relative grid h-10 w-10 place-items-center text-ink transition hover:text-brass"
            >
              <BagIcon size={19} />
              {hydrated && count > 0 ? (
                <span className="absolute top-0.5 right-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-brass px-1 text-[0.6rem] font-medium text-cream">
                  {count}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 animate-fade bg-cream lg:hidden">
          <div className="flex h-[70px] items-center justify-between border-b border-espresso/10 px-5">
            <span className="font-display text-[1.3rem] tracking-[0.2em] uppercase">Studio Ayena</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center"
            >
              <CloseIcon size={22} />
            </button>
          </div>
          <nav className="flex flex-col px-6 py-10">
            {NAV.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="animate-fade-up border-b border-espresso/10 py-5 font-display text-[2rem] leading-none tracking-tight"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/shop"
              className="animate-fade-up mt-10 inline-flex items-center justify-between border border-ink px-5 py-4 text-[0.7rem] tracking-[0.2em] uppercase"
              style={{ animationDelay: "300ms" }}
            >
              Shop all mirrors
            </Link>
          </nav>
          <div className="absolute inset-x-0 bottom-0 border-t border-espresso/10 px-6 py-6 text-[0.65rem] tracking-[0.2em] text-stone uppercase">
            London · New York · By appointment
          </div>
        </div>
      ) : null}
    </header>
  );
}
