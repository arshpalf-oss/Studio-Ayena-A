"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { CheckIcon, CloseIcon, SearchIcon } from "@/components/icons";
import {
  FINISH_OPTIONS,
  PRICE_BANDS,
  SHAPE_OPTIONS,
  SORT_OPTIONS,
  STYLE_OPTIONS,
  type FilterOption,
} from "@/lib/catalog";

type CollectionOption = { slug: string; name: string };

function useFilterNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function push(params: URLSearchParams) {
    const query = params.toString();
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  }

  function toggle(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    const current = new Set((params.get(key) ?? "").split(",").filter(Boolean));
    if (current.has(value)) current.delete(value);
    else current.add(value);
    if (current.size > 0) params.set(key, Array.from(current).join(","));
    else params.delete(key);
    push(params);
  }

  function setValue(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    push(params);
  }

  function clearAll() {
    push(new URLSearchParams());
  }

  return { searchParams, isPending, toggle, setValue, clearAll, push };
}

function CheckRow({
  label,
  selected,
  onToggle,
}: {
  label: string;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={selected}
      className="group flex w-full items-center gap-3 py-[7px] text-left"
    >
      <span
        className={`grid h-[15px] w-[15px] shrink-0 place-items-center border transition-colors ${
          selected
            ? "border-ink bg-ink text-cream"
            : "border-espresso/25 bg-transparent text-transparent group-hover:border-espresso/60"
        }`}
      >
        <CheckIcon size={10} />
      </span>
      <span
        className={`text-[0.8rem] transition-colors ${
          selected ? "text-ink" : "text-espresso/75 group-hover:text-ink"
        }`}
      >
        {label}
      </span>
    </button>
  );
}

function FilterGroup({
  title,
  options,
  paramKey,
  searchParams,
  toggle,
}: {
  title: string;
  options: FilterOption[];
  paramKey: string;
  searchParams: URLSearchParams;
  toggle: (key: string, value: string) => void;
}) {
  const selected = new Set((searchParams.get(paramKey) ?? "").split(",").filter(Boolean));
  return (
    <div className="border-t border-espresso/12 py-6 first:border-t-0 first:pt-0">
      <p className="label mb-3 text-[0.6rem] text-ink">{title}</p>
      <div>
        {options.map((option) => (
          <CheckRow
            key={option.value}
            label={option.label}
            selected={selected.has(option.value)}
            onToggle={() => toggle(paramKey, option.value)}
          />
        ))}
      </div>
    </div>
  );
}

function FilterPanel({
  collections,
  className = "",
}: {
  collections: CollectionOption[];
  className?: string;
}) {
  const { searchParams, toggle, setValue, clearAll } = useFilterNavigation();
  const [term, setTerm] = useState(searchParams.get("q") ?? "");

  useEffect(() => {
    setTerm(searchParams.get("q") ?? "");
  }, [searchParams]);

  const hasFilters = Array.from(searchParams.keys()).some((key) => key !== "sort");

  return (
    <div className={className}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setValue("q", term.trim());
        }}
        className="relative mb-7"
      >
        <SearchIcon size={15} className="absolute top-1/2 left-3 -translate-y-1/2 text-stone" />
        <input
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Search mirrors, finishes…"
          aria-label="Search mirrors"
          className="field py-2.5! pl-9! text-[0.8rem]"
        />
      </form>

      <div className="flex items-center justify-between border-b border-espresso/12 pb-4">
        <p className="label text-[0.6rem] text-ink">Refine</p>
        {hasFilters ? (
          <button
            type="button"
            onClick={clearAll}
            className="text-[0.62rem] tracking-[0.14em] text-brass uppercase hover:text-ink"
          >
            Clear all
          </button>
        ) : null}
      </div>

      <div className="pt-5">
        <FilterGroup
          title="Edition"
          options={collections.map((collection) => ({
            value: collection.slug,
            label: collection.name,
          }))}
          paramKey="collection"
          searchParams={searchParams}
          toggle={toggle}
        />
        <FilterGroup
          title="Character"
          options={STYLE_OPTIONS}
          paramKey="style"
          searchParams={searchParams}
          toggle={toggle}
        />
        <FilterGroup
          title="Silhouette"
          options={SHAPE_OPTIONS}
          paramKey="shape"
          searchParams={searchParams}
          toggle={toggle}
        />
        <FilterGroup
          title="Finish"
          options={FINISH_OPTIONS}
          paramKey="finish"
          searchParams={searchParams}
          toggle={toggle}
        />
        <FilterGroup
          title="Investment"
          options={PRICE_BANDS.map((band) => ({ value: band.value, label: band.label }))}
          paramKey="band"
          searchParams={searchParams}
          toggle={toggle}
        />
        <div className="border-t border-espresso/12 py-6">
          <CheckRow
            label="Ready to ship only"
            selected={searchParams.get("stock") === "1"}
            onToggle={() => setValue("stock", searchParams.get("stock") === "1" ? "" : "1")}
          />
        </div>
      </div>

      <div className="border-t border-espresso/12 pt-5">
        <p className="text-[0.72rem] leading-relaxed text-stone">
          Looking for something impossible? Our bespoke studio draws to any dimension.
        </p>
        <a
          href="/customize"
          className="mt-3 inline-block text-[0.65rem] tracking-[0.16em] text-brass uppercase hover:text-ink"
        >
          Commission a mirror →
        </a>
      </div>
    </div>
  );
}

export function ShopFilters({ collections }: { collections: CollectionOption[] }) {
  const [open, setOpen] = useState(false);
  const { searchParams } = useFilterNavigation();
  const activeCount = Array.from(searchParams.keys()).reduce((total, key) => {
    if (key === "sort" || key === "q") return total;
    return total + (searchParams.get(key) ?? "").split(",").filter(Boolean).length;
  }, 0);

  return (
    <>
      <aside className="hidden lg:block">
        <div className="sticky top-[124px] max-h-[calc(100vh-140px)] overflow-y-auto pr-2 hide-scrollbar">
          <FilterPanel collections={collections} />
        </div>
      </aside>

      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 border border-espresso/25 px-4 py-2.5 text-[0.65rem] tracking-[0.16em] uppercase"
        >
          Filters
          {activeCount > 0 ? (
            <span className="grid h-4 w-4 place-items-center rounded-full bg-ink text-[0.58rem] text-cream">
              {activeCount}
            </span>
          ) : null}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[55] lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
          />
          <div className="absolute inset-y-0 left-0 flex w-[88%] max-w-[380px] animate-drawer-in flex-col bg-cream shadow-[24px_0_60px_rgba(28,26,23,0.18)]">
            <div className="flex items-center justify-between border-b border-espresso/12 px-5 py-4">
              <p className="font-display text-xl">Refine the collection</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close filters"
                className="grid h-9 w-9 place-items-center"
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterPanel collections={collections} />
            </div>
            <div className="border-t border-espresso/12 p-4">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-full bg-ink px-6 py-3.5 text-[0.68rem] tracking-[0.2em] text-cream uppercase"
              >
                View results
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function SortSelect() {
  const { searchParams, setValue, isPending } = useFilterNavigation();
  const value = searchParams.get("sort") ?? "featured";
  return (
    <label className="flex items-center gap-2 text-[0.65rem] tracking-[0.14em] text-stone uppercase">
      <span className={`hidden sm:inline ${isPending ? "opacity-50" : ""}`}>Sort</span>
      <select
        value={value}
        onChange={(event) => setValue("sort", event.target.value)}
        className="border border-espresso/20 bg-transparent py-2 pr-7 pl-3 text-[0.68rem] tracking-[0.1em] text-ink uppercase outline-none focus:border-brass"
        aria-label="Sort products"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ActiveFilterChips({ collections }: { collections: CollectionOption[] }) {
  const { searchParams, toggle, setValue, clearAll } = useFilterNavigation();
  const dict = new Map<string, string>();
  collections.forEach((collection) => dict.set(`collection:${collection.slug}`, collection.name));
  STYLE_OPTIONS.forEach((option) => dict.set(`style:${option.value}`, option.label));
  SHAPE_OPTIONS.forEach((option) => dict.set(`shape:${option.value}`, option.label));
  FINISH_OPTIONS.forEach((option) => dict.set(`finish:${option.value}`, option.label));
  PRICE_BANDS.forEach((option) => dict.set(`band:${option.value}`, option.label));

  const chips: { key: string; value: string; label: string }[] = [];
  searchParams.forEach((raw, key) => {
    if (key === "sort") return;
    if (key === "q") {
      chips.push({ key, value: raw, label: `“${raw}”` });
      return;
    }
    if (key === "stock") {
      chips.push({ key, value: raw, label: "Ready to ship" });
      return;
    }
    raw
      .split(",")
      .filter(Boolean)
      .forEach((value) => {
        chips.push({
          key,
          value,
          label: dict.get(`${key}:${value}`) ?? value,
        });
      });
  });

  if (chips.length === 0) return null;

  return (
    <div className="mb-7 flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={`${chip.key}-${chip.value}`}
          type="button"
          onClick={() => (chip.key === "stock" ? setValue("stock", "") : toggle(chip.key, chip.value))}
          className="group inline-flex items-center gap-2 border border-espresso/20 bg-cream px-3 py-1.5 text-[0.66rem] tracking-[0.06em] text-espresso transition hover:border-ink"
        >
          {chip.label}
          <CloseIcon size={11} className="text-stone transition group-hover:text-ink" />
        </button>
      ))}
      <button
        type="button"
        onClick={clearAll}
        className="ml-1 text-[0.64rem] tracking-[0.14em] text-stone uppercase underline underline-offset-4 hover:text-ink"
      >
        Reset
      </button>
    </div>
  );
}
