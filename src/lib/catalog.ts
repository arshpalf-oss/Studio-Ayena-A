export type FilterOption = { value: string; label: string };

export const STYLE_OPTIONS: FilterOption[] = [
  { value: "antique", label: "Antique & Heirloom" },
  { value: "modern", label: "Modern Grandeur" },
  { value: "unique", label: "Cabinet of Curiosities" },
  { value: "decorative", label: "Decorative Salon" },
  { value: "luxury", label: "Signature Luxury" },
];

export const SHAPE_OPTIONS: FilterOption[] = [
  { value: "oval", label: "Oval" },
  { value: "round", label: "Round" },
  { value: "rectangular", label: "Rectangular" },
  { value: "arched", label: "Arched" },
  { value: "scalloped", label: "Scalloped" },
  { value: "shield", label: "Shield" },
  { value: "triptych", label: "Triptych" },
  { value: "full-length", label: "Full Length" },
];

export const PRICE_BANDS: { value: string; label: string; min: number; max: number | null }[] = [
  { value: "under-3k", label: "Under $3,000", min: 0, max: 300000 },
  { value: "3k-6k", label: "$3,000 – $6,000", min: 300000, max: 600000 },
  { value: "6k-10k", label: "$6,000 – $10,000", min: 600000, max: 1000000 },
  { value: "10k-plus", label: "$10,000 & above", min: 1000000, max: null },
];

export const SORT_OPTIONS: FilterOption[] = [
  { value: "featured", label: "Curator's edit" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Highest rated" },
  { value: "newest", label: "Recently added" },
];

export const FINISH_OPTIONS: FilterOption[] = [
  { value: "gold", label: "Gilt & gold leaf" },
  { value: "brass", label: "Brass & bronze" },
  { value: "steel", label: "Blackened steel" },
  { value: "wood", label: "Walnut & oak" },
  { value: "ivory", label: "Ivory & plaster" },
  { value: "silver", label: "Silver & nickel" },
];

export const DELIVERY_METHODS = [
  {
    id: "white-glove",
    name: "White-glove delivery & placement",
    detail: "Two-person team, unpacking, placement and packaging removal. 5–8 business days.",
    priceCents: 0,
  },
  {
    id: "standard",
    name: "Signature freight",
    detail: "Insured door-to-door freight with protective crating. 7–12 business days.",
    priceCents: 9000,
  },
  {
    id: "installation",
    name: "Installation by our atelier",
    detail: "Certified artisan secures your mirror to masonry, plaster or panel. 10–14 business days.",
    priceCents: 39000,
  },
  {
    id: "international",
    name: "International concierge",
    detail: "Customs-cleared worldwide delivery, quoted within one business day.",
    priceCents: 0,
  },
];

export const FREE_WHITE_GLOVE_THRESHOLD = 500000;

export const PROMO_CODES: Record<string, { percentOff: number; label: string }> = {
  AYENA10: { percentOff: 10, label: "10% private client credit" },
  SALON5: { percentOff: 5, label: "5% salon welcome" },
};

export const TAX_RATE = 0.0825;
