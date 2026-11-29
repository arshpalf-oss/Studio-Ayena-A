"use client";

import { useState, type ReactNode } from "react";
import { MinusIcon, PlusIcon } from "@/components/icons";

export function Accordion({
  items,
  defaultOpen = -1,
}: {
  items: { title: string; content: ReactNode }[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-espresso/12">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title} className="border-b border-espresso/12">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="text-[0.72rem] tracking-[0.16em] uppercase">{item.title}</span>
              <span className="shrink-0 text-stone">{isOpen ? <MinusIcon size={14} /> : <PlusIcon size={14} />}</span>
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0">
                <div className="pb-5 text-[0.82rem] leading-relaxed text-stone">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
