"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { ArrowRightIcon, CheckIcon, SparkIcon } from "@/components/icons";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import {
  CUSTOM_EXTRAS,
  CUSTOM_FINISHES,
  CUSTOM_GLASS,
  CUSTOM_MOUNTS,
  CUSTOM_SHAPES,
  CUSTOM_SIZES,
  DEFAULT_CUSTOMIZATION,
  customLeadTime,
  customPreviewImage,
  customizationSummary,
  priceCustomization,
  type CustomizerState,
  type ShapeKey,
} from "@/lib/customizer";

function MirrorPreview({ state }: { state: CustomizerState }) {
  const finish = CUSTOM_FINISHES.find((item) => item.id === state.finish) ?? CUSTOM_FINISHES[0];
  const glass = CUSTOM_GLASS.find((item) => item.id === state.glass) ?? CUSTOM_GLASS[0];

  const glassTints: Record<string, [string, string]> = {
    heritage: ["#f7f4ee", "#d9d6ce"],
    antiqued: ["#e4ddcd", "#b7ac95"],
    smoked: ["#b9ad9b", "#6f6558"],
    reeded: ["#efe9dd", "#c3bbaa"],
  };
  const [tintTop, tintBottom] = glassTints[glass.id] ?? glassTints.heritage;

  const shapes: Record<ShapeKey, ReactNode> = {
    arch: <path d="M 62 356 L 62 168 A 98 98 0 0 1 258 168 L 258 356 Z" />,
    round: <circle cx="160" cy="212" r="98" />,
    rect: <path d="M 64 84 H 256 V 356 H 64 Z" />,
    oval: <ellipse cx="160" cy="214" rx="94" ry="142" />,
    scallop: <path d="M 78 96 H 242 V 344 H 78 Z" />,
  };

  const scallopPetals = [];
  if (state.shape === "scallop") {
    for (let x = 78; x <= 242; x += 27.5) {
      scallopPetals.push({ cx: x, cy: 96 });
      scallopPetals.push({ cx: x, cy: 344 });
    }
    for (let y = 128; y <= 312; y += 30.5) {
      scallopPetals.push({ cx: 78, cy: y });
      scallopPetals.push({ cx: 242, cy: y });
    }
  }

  const engravingColor = glass.id === "smoked" ? "#f4ede1" : "#4a4034";

  return (
    <svg viewBox="0 0 320 420" className="h-full w-full" role="img" aria-label="Live preview of your bespoke mirror">
      <defs>
        <linearGradient id="glassTint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tintTop} />
          <stop offset="55%" stopColor={tintBottom} />
          <stop offset="100%" stopColor={tintTop} />
        </linearGradient>
        <linearGradient id="frameGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={finish.swatch} />
          <stop offset="45%" stopColor={finish.swatch} stopOpacity="0.72" />
          <stop offset="100%" stopColor={finish.swatch} />
        </linearGradient>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6f1e6" />
          <stop offset="100%" stopColor="#e8dfcd" />
        </linearGradient>
        <filter id="haloBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <rect width="320" height="420" fill="url(#wallGrad)" />
      <rect y="356" width="320" height="64" fill="#ded3bf" opacity="0.55" />
      <ellipse cx="160" cy="386" rx="104" ry="9" fill="#1c1a17" opacity="0.13" />

      {state.extras.includes("halo") ? (
        <g filter="url(#haloBlur)" opacity="0.65">
          <g fill="none" stroke="#f0cd93" strokeWidth="16">
            {shapes[state.shape]}
          </g>
        </g>
      ) : null}

      {scallopPetals.map((petal, index) => (
        <circle key={index} cx={petal.cx} cy={petal.cy} r="15" fill="url(#frameGrad)" />
      ))}

      <g fill="url(#glassTint)" stroke="url(#frameGrad)" strokeWidth="15" strokeLinejoin="round">
        {shapes[state.shape]}
      </g>
      <g fill="none" stroke="#1c1a17" strokeOpacity="0.18" strokeWidth="1.2">
        {shapes[state.shape]}
      </g>

      {state.extras.includes("bevel") ? (
        <g fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="2">
          <g transform="translate(0,0) scale(1)" opacity="0.9">
            {shapes[state.shape]}
          </g>
        </g>
      ) : null}

      {glass.id === "reeded" ? (
        <g stroke="#8c8372" strokeOpacity="0.32" strokeWidth="1.5">
          {[92, 118, 144, 170, 196, 222].map((x) => (
            <line key={x} x1={x} y1={state.shape === "round" ? 140 : 100} x2={x} y2={340} />
          ))}
        </g>
      ) : null}

      <g stroke="#ffffff" strokeOpacity="0.4" strokeWidth="9" strokeLinecap="round">
        <line x1="98" y1="300" x2="150" y2="180" />
        <line x1="126" y1="316" x2="176" y2="200" />
      </g>

      {state.engraving.trim() ? (
        <text
          x="160"
          y={state.shape === "round" ? 226 : 132}
          textAnchor="middle"
          fill={engravingColor}
          fillOpacity="0.85"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="13"
          letterSpacing="2.5"
        >
          {state.engraving.trim().slice(0, 24).toUpperCase()}
        </text>
      ) : null}

      {state.mount === "cheval" ? (
        <g stroke="url(#frameGrad)" strokeWidth="8" strokeLinecap="round">
          <line x1="76" y1="352" x2="54" y2="398" />
          <line x1="244" y1="352" x2="266" y2="398" />
          <line x1="52" y1="398" x2="86" y2="398" />
          <line x1="234" y1="398" x2="268" y2="398" />
          <line x1="70" y1="372" x2="250" y2="372" strokeWidth="4" />
        </g>
      ) : null}
      {state.mount === "overmantel" ? (
        <rect x="40" y="356" width="240" height="12" fill="url(#frameGrad)" />
      ) : null}

      {state.extras.includes("sconces") ? (
        <g>
          {[36, 284].map((x) => (
            <g key={x}>
              <path
                d={`M ${x} 240 q ${x < 160 ? 16 : -16} -16 ${x < 160 ? 22 : -22} 4`}
                fill="none"
                stroke={finish.swatch}
                strokeWidth="3.5"
              />
              <rect x={x - 3} y={216} width="6" height="26" fill="#f5eede" stroke={finish.swatch} strokeWidth="1.5" />
              <ellipse cx={x} cy={210} rx="4" ry="7" fill="#e9a94d" />
            </g>
          ))}
        </g>
      ) : null}
    </svg>
  );
}

function StepHeading({ number, title, note }: { number: string; title: string; note?: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-espresso/12 pb-3">
      <h3 className="flex items-baseline gap-3 font-display text-xl">
        <span className="text-[0.72rem] tracking-[0.16em] text-brass">{number}</span>
        {title}
      </h3>
      {note ? <span className="text-[0.64rem] tracking-[0.1em] text-stone uppercase">{note}</span> : null}
    </div>
  );
}

export function Customizer() {
  const { addLine } = useCart();
  const [state, setState] = useState<CustomizerState>(DEFAULT_CUSTOMIZATION);
  const [added, setAdded] = useState(false);

  const price = useMemo(() => priceCustomization(state), [state]);
  const summary = useMemo(() => customizationSummary(state), [state]);
  const leadTime = customLeadTime(state);
  const shape = CUSTOM_SHAPES.find((item) => item.id === state.shape) ?? CUSTOM_SHAPES[0];

  function update<K extends keyof CustomizerState>(key: K, value: CustomizerState[K]) {
    setState((current) => ({ ...current, [key]: value }));
  }

  function toggleExtra(id: string) {
    setState((current) => ({
      ...current,
      extras: current.extras.includes(id)
        ? current.extras.filter((item) => item !== id)
        : [...current.extras, id],
    }));
  }

  function addCommission() {
    addLine({
      slug: "bespoke-mirror",
      name: `Bespoke ${shape.name.replace("The ", "")} Mirror`,
      image: customPreviewImage(state),
      priceCents: price,
      quantity: 1,
      options: summary,
      leadTime,
      custom: true,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
      <div className="lg:sticky lg:top-[124px] lg:self-start">
        <div className="relative aspect-[4/5] w-full overflow-hidden border border-espresso/12 bg-parchment">
          <MirrorPreview state={state} />
          <div className="absolute top-4 left-4 bg-cream/90 px-3 py-1.5 text-[0.55rem] tracking-[0.2em] text-espresso uppercase backdrop-blur">
            Live atelier preview
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 bg-cream/92 px-4 py-3 backdrop-blur">
            <div>
              <p className="text-[0.55rem] tracking-[0.18em] text-stone uppercase">Your commission</p>
              <p className="mt-1 font-display text-xl leading-tight">{shape.name}</p>
            </div>
            <p className="font-display text-2xl">{formatPrice(price)}</p>
          </div>
        </div>
        <p className="mt-3 text-center text-[0.64rem] tracking-[0.1em] text-stone uppercase">
          Indicative drawing · final elevation issued for approval
        </p>
      </div>

      <div>
        <div className="border border-espresso/12 bg-cream p-6 md:p-8">
          <div>
            <StepHeading number="01" title="Silhouette" note="Choose a form" />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {CUSTOM_SHAPES.map((option) => {
                const selected = option.id === state.shape;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update("shape", option.id)}
                    aria-pressed={selected}
                    className={`border px-3 py-3 text-left transition ${
                      selected ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
                    }`}
                  >
                    <span className="block text-[0.78rem]">{option.name}</span>
                    <span className="mt-1 block text-[0.62rem] text-stone">
                      from {formatPrice(option.baseCents)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <StepHeading number="02" title="Proportions" note="Any size possible" />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CUSTOM_SIZES.map((option) => {
                const selected = option.id === state.size;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update("size", option.id)}
                    aria-pressed={selected}
                    className={`border px-3 py-3 text-left transition ${
                      selected ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
                    }`}
                  >
                    <span className="block text-[0.78rem]">{option.name}</span>
                    <span className="mt-1 block text-[0.62rem] text-stone">{option.dims}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <StepHeading number="03" title="Finish" note={CUSTOM_FINISHES.find((f) => f.id === state.finish)?.note} />
            <div className="flex flex-wrap gap-2.5">
              {CUSTOM_FINISHES.map((option) => {
                const selected = option.id === state.finish;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update("finish", option.id)}
                    aria-pressed={selected}
                    className={`flex items-center gap-2.5 border py-2 pr-3.5 pl-2 text-left transition ${
                      selected ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
                    }`}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full ring-1 ring-espresso/20 ring-inset"
                      style={{ backgroundColor: option.swatch }}
                    />
                    <span>
                      <span className="block text-[0.74rem] leading-tight">{option.name}</span>
                      <span className="block text-[0.6rem] text-stone">
                        {option.addCents === 0 ? "Included" : `+${formatPrice(option.addCents)}`}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <StepHeading number="04" title="Glass" />
            <div className="grid gap-2 sm:grid-cols-2">
              {CUSTOM_GLASS.map((option) => {
                const selected = option.id === state.glass;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update("glass", option.id)}
                    aria-pressed={selected}
                    className={`border px-3 py-2.5 text-left transition ${
                      selected ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[0.76rem]">{option.name}</span>
                      <span className="text-[0.62rem] text-stone">
                        {option.addCents === 0 ? "—" : `+${formatPrice(option.addCents)}`}
                      </span>
                    </span>
                    <span className="mt-1 block text-[0.62rem] text-stone">{option.note}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8">
            <StepHeading number="05" title="Mounting & details" />
            <div className="flex flex-wrap gap-2">
              {CUSTOM_MOUNTS.map((option) => {
                const selected = option.id === state.mount;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => update("mount", option.id)}
                    aria-pressed={selected}
                    className={`border px-3.5 py-2 text-[0.74rem] transition ${
                      selected ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
                    }`}
                  >
                    {option.name}
                    {option.addCents > 0 ? (
                      <span className="ml-2 text-[0.62rem] text-stone">+{formatPrice(option.addCents)}</span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {CUSTOM_EXTRAS.map((option) => {
                const selected = state.extras.includes(option.id);
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => toggleExtra(option.id)}
                    aria-pressed={selected}
                    className={`flex items-start gap-2.5 border px-3 py-2.5 text-left transition ${
                      selected ? "border-ink bg-ivory/70" : "border-espresso/15 hover:border-espresso/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 grid h-[15px] w-[15px] shrink-0 place-items-center border ${
                        selected ? "border-ink bg-ink text-cream" : "border-espresso/30 text-transparent"
                      }`}
                    >
                      <CheckIcon size={10} />
                    </span>
                    <span>
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-[0.74rem]">{option.name}</span>
                        <span className="text-[0.6rem] text-stone">+{formatPrice(option.addCents)}</span>
                      </span>
                      <span className="mt-0.5 block text-[0.6rem] text-stone">{option.note}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label className="text-[0.6rem] tracking-[0.18em] text-stone uppercase" htmlFor="engraving">
                Monogram or motto (optional)
              </label>
              <input
                id="engraving"
                value={state.engraving}
                maxLength={24}
                onChange={(event) => update("engraving", event.target.value)}
                placeholder="A · 1974"
                className="field mt-2"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 border border-ink bg-ivory/70 p-6 md:p-8">
          <div className="flex items-end justify-between gap-4 border-b border-espresso/15 pb-4">
            <div>
              <p className="label text-brass">Your commission</p>
              <p className="mt-2 font-display text-2xl">{shape.name}</p>
              <p className="mt-1 text-[0.7rem] text-stone">{leadTime}</p>
            </div>
            <p className="font-display text-3xl">{formatPrice(price)}</p>
          </div>
          <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
            {summary.map((row) => (
              <li key={row.label} className="text-[0.7rem] leading-relaxed text-stone">
                <span className="text-espresso">{row.label}:</span> {row.value}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={addCommission}
            className="mt-6 flex w-full items-center justify-center gap-2 bg-ink px-6 py-4 text-[0.68rem] tracking-[0.2em] text-cream uppercase transition hover:bg-espresso"
          >
            {added ? <CheckIcon size={14} /> : <SparkIcon size={15} />}
            {added ? "Commission added to salon" : "Add commission to salon"}
          </button>
          <p className="mt-3 text-center text-[0.66rem] text-stone">
            A 50% deposit reserves your slot in the atelier. Balance due before dispatch.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-espresso/12 pt-4">
            <button
              type="button"
              onClick={() => setState(DEFAULT_CUSTOMIZATION)}
              className="text-[0.64rem] tracking-[0.14em] text-stone uppercase underline underline-offset-4 hover:text-ink"
            >
              Reset design
            </button>
            <Link
              href="#consultation"
              className="inline-flex items-center gap-2 text-[0.64rem] tracking-[0.14em] text-brass uppercase hover:text-ink"
            >
              Speak to the studio <ArrowRightIcon size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
