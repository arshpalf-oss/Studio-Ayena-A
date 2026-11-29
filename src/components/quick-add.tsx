"use client";

import { useState, type MouseEvent } from "react";
import { CheckIcon, PlusIcon } from "@/components/icons";
import { useCart } from "@/lib/cart";
import type { CartOption } from "@/lib/cart";

export function QuickAdd({
  slug,
  name,
  image,
  priceCents,
  finish,
  leadTime,
  options = [],
  label = "Quick add",
  custom = false,
}: {
  slug: string;
  name: string;
  image: string;
  priceCents: number;
  finish?: string;
  leadTime?: string;
  options?: CartOption[];
  label?: string;
  custom?: boolean;
}) {
  const { addLine } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    addLine({
      slug,
      name,
      image,
      priceCents,
      quantity: 1,
      options: finish ? [{ label: "Finish", value: finish }, ...options] : options,
      leadTime,
      custom,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 bg-cream/95 px-3 py-2.5 text-[0.62rem] tracking-[0.18em] text-ink uppercase backdrop-blur transition-colors hover:bg-ink hover:text-cream"
    >
      {added ? <CheckIcon size={13} /> : <PlusIcon size={13} />}
      {added ? "Added to salon" : label}
    </button>
  );
}
