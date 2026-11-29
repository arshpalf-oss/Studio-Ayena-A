"use client";

import Image from "next/image";
import Link from "next/link";
import { CloseIcon, MinusIcon, PlusIcon, ArrowRightIcon, SparkIcon } from "@/components/icons";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { FREE_WHITE_GLOVE_THRESHOLD } from "@/lib/catalog";

export function CartDrawer() {
  const { lines, isOpen, closeCart, updateQuantity, removeLine, subtotalCents, count, hydrated } =
    useCart();

  if (!isOpen) return null;

  const remaining = Math.max(FREE_WHITE_GLOVE_THRESHOLD - subtotalCents, 0);
  const progress = Math.min(100, Math.round((subtotalCents / FREE_WHITE_GLOVE_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 animate-fade bg-ink/45 backdrop-blur-[2px]"
      />
      <aside className="relative flex h-full w-full max-w-[460px] animate-drawer-in flex-col bg-cream shadow-[-24px_0_60px_rgba(28,26,23,0.18)]">
        <header className="flex items-center justify-between border-b border-espresso/12 px-6 py-5">
          <div>
            <p className="label text-stone">Your salon</p>
            <h2 className="mt-1 font-display text-2xl">
              {hydrated ? `${count} ${count === 1 ? "piece" : "pieces"}` : "Shopping bag"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="grid h-10 w-10 place-items-center text-ink transition hover:text-brass"
          >
            <CloseIcon size={22} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full border border-brass/40 text-brass">
              <SparkIcon size={24} />
            </span>
            <h3 className="mt-6 font-display text-2xl">Your salon awaits</h3>
            <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-stone">
              Nothing chosen yet. Begin with the collection, or commission something entirely your own.
            </p>
            <div className="mt-7 flex w-full max-w-[260px] flex-col gap-3">
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-flex items-center justify-center gap-2 bg-ink px-6 py-3.5 text-[0.68rem] tracking-[0.2em] text-cream uppercase transition hover:bg-espresso"
              >
                Explore the collection
              </Link>
              <Link
                href="/customize"
                onClick={closeCart}
                className="inline-flex items-center justify-center gap-2 border border-ink/25 px-6 py-3.5 text-[0.68rem] tracking-[0.2em] uppercase transition hover:border-ink"
              >
                Design your own mirror
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="border-b border-espresso/10 bg-ivory/70 px-6 py-4">
              {remaining > 0 ? (
                <p className="text-[0.72rem] text-espresso">
                  You are {formatPrice(remaining)} from complimentary white-glove delivery.
                </p>
              ) : (
                <p className="text-[0.72rem] text-espresso">
                  Complimentary white-glove delivery unlocked — beautifully done.
                </p>
              )}
              <div className="mt-2.5 h-[3px] w-full bg-espresso/12">
                <div
                  className="h-full bg-brass transition-[width] duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-espresso/10">
                {lines.map((line) => (
                  <li key={line.key} className="flex gap-4 py-5">
                    <Link
                      href={line.custom ? "/customize" : `/product/${line.slug}`}
                      onClick={closeCart}
                      className="relative h-[112px] w-[86px] shrink-0 overflow-hidden bg-ivory"
                    >
                      <Image
                        src={line.image}
                        alt={line.name}
                        fill
                        sizes="86px"
                        className="object-cover transition duration-700 hover:scale-105"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={line.custom ? "/customize" : `/product/${line.slug}`}
                          onClick={closeCart}
                          className="font-display text-[1.05rem] leading-tight hover:text-brass"
                        >
                          {line.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          aria-label={`Remove ${line.name}`}
                          className="mt-0.5 text-stone transition hover:text-oxblood"
                        >
                          <CloseIcon size={14} />
                        </button>
                      </div>
                      {line.options.length > 0 ? (
                        <ul className="mt-1.5 space-y-0.5">
                          {line.options.slice(0, 4).map((option) => (
                            <li key={`${line.key}-${option.label}`} className="text-[0.68rem] text-stone">
                              {option.label}: {option.value}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {line.leadTime ? (
                        <p className="mt-1 text-[0.65rem] tracking-[0.04em] text-brass">{line.leadTime}</p>
                      ) : null}
                      <div className="mt-2.5 flex items-center justify-between gap-3">
                        <div className="flex items-center border border-espresso/20">
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.key, line.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="grid h-7 w-7 place-items-center text-espresso transition hover:bg-ivory"
                          >
                            <MinusIcon size={12} />
                          </button>
                          <span className="w-7 text-center text-xs">{line.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(line.key, line.quantity + 1)}
                            aria-label="Increase quantity"
                            className="grid h-7 w-7 place-items-center text-espresso transition hover:bg-ivory"
                          >
                            <PlusIcon size={12} />
                          </button>
                        </div>
                        <p className="text-sm tracking-wide">
                          {formatPrice(line.priceCents * line.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="border-t border-espresso/12 bg-cream px-6 pt-5 pb-7">
              <div className="flex items-center justify-between">
                <span className="text-[0.68rem] tracking-[0.2em] uppercase">Subtotal</span>
                <span className="font-display text-2xl">{formatPrice(subtotalCents)}</span>
              </div>
              <p className="mt-1 text-[0.7rem] text-stone">
                Duties and taxes calculated at checkout. Insured worldwide delivery.
              </p>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="mt-4 flex items-center justify-center gap-2 bg-ink px-6 py-4 text-[0.7rem] tracking-[0.22em] text-cream uppercase transition hover:bg-espresso"
              >
                Proceed to checkout
                <ArrowRightIcon size={15} />
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full text-center text-[0.68rem] tracking-[0.18em] text-stone uppercase transition hover:text-ink"
              >
                Continue browsing
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
