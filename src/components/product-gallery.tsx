"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";

export function ProductGallery({
  images,
  name,
  subtitle,
}: {
  images: string[];
  name: string;
  subtitle: string;
}) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const safeImages = images.length > 0 ? images : [""];

  function go(direction: number) {
    setActive((current) => (current + direction + safeImages.length) % safeImages.length);
  }

  return (
    <div className="flex flex-col gap-4 lg:flex-row-reverse lg:gap-5">
      <div className="relative flex-1">
        <div
          className="group relative aspect-[4/5] w-full overflow-hidden bg-ivory"
          onMouseLeave={() => setZoomed(false)}
        >
          {safeImages.map((image, index) => (
            <Image
              key={image}
              src={image}
              alt={`${name} — view ${index + 1}`}
              fill
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 55vw"
              className={`object-cover transition-all duration-[900ms] ease-out ${
                index === active ? "opacity-100" : "opacity-0"
              } ${zoomed && index === active ? "scale-[1.14]" : "scale-100"}`}
            />
          ))}
          <button
            type="button"
            onClick={() => setZoomed((value) => !value)}
            className="absolute inset-0 cursor-zoom-in"
            aria-label="Toggle image zoom"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
            <span className="bg-cream/90 px-3 py-1.5 text-[0.58rem] tracking-[0.18em] text-espresso uppercase backdrop-blur">
              {active + 1} / {safeImages.length}
            </span>
            <span className="hidden bg-cream/90 px-3 py-1.5 text-[0.58rem] tracking-[0.18em] text-espresso uppercase backdrop-blur sm:block">
              {subtitle}
            </span>
          </div>
          <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between px-3 opacity-0 transition-opacity group-hover:opacity-100 sm:px-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-ink shadow-sm backdrop-blur transition hover:bg-cream"
            >
              <ArrowLeftIcon size={16} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-ink shadow-sm backdrop-blur transition hover:bg-cream"
            >
              <ArrowRightIcon size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="hide-scrollbar flex gap-3 overflow-x-auto lg:w-[92px] lg:flex-col lg:overflow-visible">
        {safeImages.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`View image ${index + 1}`}
            aria-current={index === active}
            className={`relative aspect-[4/5] w-[72px] shrink-0 overflow-hidden bg-ivory transition-all lg:w-full ${
              index === active
                ? "ring-1 ring-ink ring-offset-2 ring-offset-cream"
                : "opacity-70 hover:opacity-100"
            }`}
          >
            <Image src={image} alt="" fill sizes="92px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
