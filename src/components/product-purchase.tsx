"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { CheckIcon, MinusIcon, PlusIcon, TruckIcon } from "@/components/icons";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

const GLASS_UPGRADES = [
  { id: "standard", name: "As made", detail: "The original plate specified for this piece", addCents: 0 },
  { id: "antiqued", name: "Antiqued mercury", detail: "Mottled, old-world reflection", addCents: 18000 },
  { id: "museum", name: "Ultra-clear museum", detail: "Low-iron, invisible from most angles", addCents: 32000 },
];

const INSTALLATION_CENTS = 39000;

export function ProductPurchase({
  slug,
  name,
  image,
  priceCents,
  compareAtCents,
  finish,
  glass,
  leadTime,
  inStock,
}: {
  slug: string;
  name: string;
  image: string;
  priceCents: number;
  compareAtCents: number | null;
  finish: string;
  glass: string;
  leadTime: string;
  inStock: boolean;
}) {
  const router = useRouter();
  const { addLine } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [glassChoice, setGlassChoice] = useState("standard");
  const [installation, setInstallation] = useState(false);

  const glassOption = GLASS_UPGRADES.find((option) => option.id === glassChoice) ?? GLASS_UPGRADES[0];
  const unitPrice = priceCents + glassOption.addCents + (installation ? INSTALLATION_CENTS : 0);
  const options = [
    { label: "Finish", value: finish },
    {
      label: "Glass",
      value:
        glassChoice === "standard"
          ? glass
          : `${glassOption.name}${glassOption.addCents ? ` (+${formatPrice(glassOption.addCents)})` : ""}`,
    },
    ...(installation
      ? [{ label: "Service", value: `Atelier installation (+${formatPrice(INSTALLATION_CENTS)})` }]
      : []),
  ];

  function add(openDrawer = true) {
    addLine({
      slug,
      name,
      image,
      priceCents: unitPrice,
      quantity,
      options,
      leadTime,
    });
    if (!openDrawer) router.push("/checkout");
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <p className="font-display text-3xl">{formatPrice(unitPrice)}</p>
        {compareAtCents && compareAtCents > priceCents ? (
          <p className="pb-1 text-sm text-stone line-through">{formatPrice(compareAtCents)}</p>
        ) : null}
        <p className="pb-1.5 text-[0.65rem] tracking-[0.12em] text-stone uppercase">
          {inStock ? "· Ready to ship" : "· Made to order"}
        </p>
      </div>
      <p className="mt-1 text-[0.72rem] text-stone">
        Duty and taxes calculated at checkout. Insured worldwide shipping included above $5,000.
      </p>

      <div className="mt-7 space-y-6">
        <div>
          <div className="mb-2.5 flex items-center justify-between">
            <p className="label text-[0.6rem]">Glass</p>
            <span className="text-[0.65rem] text-stone">Optional upgrade</span>
          </div>
          <div className="space-y-2">
            {GLASS_UPGRADES.map((option) => {
              const selected = option.id === glassChoice;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setGlassChoice(option.id)}
                  aria-pressed={selected}
                  className={`flex w-full items-center justify-between gap-4 border px-4 py-3 text-left transition ${
                    selected
                      ? "border-ink bg-ivory/70"
                      : "border-espresso/15 hover:border-espresso/40"
                  }`}
                >
                  <span>
                    <span className="block text-[0.82rem]">{option.name}</span>
                    <span className="mt-0.5 block text-[0.7rem] text-stone">{option.detail}</span>
                  </span>
                  <span className="shrink-0 text-right text-[0.75rem]">
                    {option.addCents === 0 ? "Included" : `+${formatPrice(option.addCents)}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setInstallation((value) => !value)}
          aria-pressed={installation}
          className={`flex w-full items-center justify-between gap-4 border px-4 py-3 text-left transition ${
            installation ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
          }`}
        >
          <span className="flex items-start gap-3">
            <span
              className={`mt-0.5 grid h-[15px] w-[15px] shrink-0 place-items-center border ${
                installation ? "border-ink bg-ink text-cream" : "border-espresso/30 text-transparent"
              }`}
            >
              <CheckIcon size={10} />
            </span>
            <span>
              <span className="block text-[0.82rem]">Add atelier installation</span>
              <span className="mt-0.5 block text-[0.7rem] text-stone">
                Secured to masonry, plaster or panelling by our fitter
              </span>
            </span>
          </span>
          <span className="shrink-0 text-[0.75rem]">+{formatPrice(INSTALLATION_CENTS)}</span>
        </button>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <div className="flex items-center justify-between border border-espresso/20 sm:w-[126px]">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label="Decrease quantity"
            className="grid h-12 w-10 place-items-center transition hover:bg-ivory"
          >
            <MinusIcon size={14} />
          </button>
          <span className="text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(10, value + 1))}
            aria-label="Increase quantity"
            className="grid h-12 w-10 place-items-center transition hover:bg-ivory"
          >
            <PlusIcon size={14} />
          </button>
        </div>
        <button
          type="button"
          onClick={() => add(true)}
          className="flex-1 bg-ink px-6 py-4 text-[0.7rem] tracking-[0.22em] text-cream uppercase transition hover:bg-espresso"
        >
          Add to bag
        </button>
        <button
          type="button"
          onClick={() => add(false)}
          className="flex-1 border border-ink px-6 py-4 text-[0.7rem] tracking-[0.22em] uppercase transition hover:bg-ink hover:text-cream"
        >
          Buy now
        </button>
      </div>

      <div className="mt-5 flex items-start gap-2.5 text-[0.74rem] text-stone">
        <TruckIcon size={16} className="mt-0.5 shrink-0 text-brass" />
        <p>{leadTime} · White-glove placement, crating and packaging removal included.</p>
      </div>

      <Link
        href="/customize"
        className="mt-5 inline-flex items-center gap-2 text-[0.66rem] tracking-[0.16em] text-brass uppercase hover:text-ink"
      >
        Commission a variation of this mirror →
      </Link>
    </div>
  );
}
