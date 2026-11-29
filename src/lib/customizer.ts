export type ShapeKey = "arch" | "round" | "rect" | "oval" | "scallop";

export type CustomizerState = {
  shape: ShapeKey;
  size: string;
  finish: string;
  glass: string;
  mount: string;
  extras: string[];
  engraving: string;
};

export const CUSTOM_SHAPES: {
  id: ShapeKey;
  name: string;
  blurb: string;
  baseCents: number;
}[] = [
  { id: "arch", name: "The Arch", blurb: "Palladian curve, cut from a single pane", baseCents: 420000 },
  { id: "round", name: "The Round", blurb: "Convex or flat, in any proportion", baseCents: 320000 },
  { id: "rect", name: "The Rectangle", blurb: "The classic trumeau silhouette", baseCents: 380000 },
  { id: "oval", name: "The Oval", blurb: "Louis-era elegance, softened corners", baseCents: 390000 },
  { id: "scallop", name: "The Scallop", blurb: "Hand-cut petals in repeating rhythm", baseCents: 460000 },
];

export const CUSTOM_SIZES = [
  { id: "petite", name: "Petite", dims: '24" × 36"', addCents: 0 },
  { id: "salon", name: "Salon", dims: '36" × 60"', addCents: 145000 },
  { id: "grand", name: "Grand", dims: '48" × 84"', addCents: 390000 },
  { id: "monumental", name: "Monumental", dims: '60" × 96"', addCents: 760000 },
];

export const CUSTOM_FINISHES = [
  { id: "gold", name: "24k Gold Leaf", swatch: "#b08d57", addCents: 0, note: "Hand-laid, 23.75k" },
  { id: "brass", name: "Antiqued Brass", swatch: "#9c7b45", addCents: 0, note: "Living patina" },
  { id: "steel", name: "Blackened Steel", swatch: "#3a3a38", addCents: 0, note: "Waxed by hand" },
  { id: "oak", name: "Pale Oak", swatch: "#c9b190", addCents: 0, note: "Fumed, cerused" },
  { id: "ivory", name: "Ivory Lacquer", swatch: "#ece3d2", addCents: 0, note: "Twelve coats" },
  { id: "verdigris", name: "Verdigris Bronze", swatch: "#5f7a6a", addCents: 42000, note: "Chemically aged" },
  { id: "nickel", name: "Polished Nickel", swatch: "#c8c9c4", addCents: 28000, note: "Mirror finish" },
];

export const CUSTOM_GLASS = [
  { id: "heritage", name: "Heritage Clear", addCents: 0, note: "High-clarity, museum grade" },
  { id: "antiqued", name: "Antiqued Mercury", addCents: 18000, note: "Mottled, old-world reflection" },
  { id: "smoked", name: "Smoked Bronze", addCents: 24000, note: "Warm, low-lit glamour" },
  { id: "reeded", name: "Reeded & Fluted", addCents: 32000, note: "Fluted columns of light" },
];

export const CUSTOM_MOUNTS = [
  { id: "wall", name: "Wall hung", addCents: 0, note: "Concealed French cleat" },
  { id: "cheval", name: "Cheval stand", addCents: 90000, note: "Freestanding, solid brass" },
  { id: "overmantel", name: "Overmantel plinth", addCents: 60000, note: "Sits above a fireplace" },
];

export const CUSTOM_EXTRAS = [
  { id: "sconces", name: "Candle sconces", addCents: 145000, note: "Pair of hand-forged arms" },
  { id: "bevel", name: "Bevelled glass edge", addCents: 38000, note: "Hand-ground 25mm bevel" },
  { id: "halo", name: "Concealed LED halo", addCents: 65000, note: "Dimmable, warm 2700K" },
  { id: "engraving", name: "Hand engraving", addCents: 42000, note: "Monogram or motto" },
];

export const DEFAULT_CUSTOMIZATION: CustomizerState = {
  shape: "arch",
  size: "salon",
  finish: "gold",
  glass: "antiqued",
  mount: "wall",
  extras: ["bevel"],
  engraving: "",
};

export function priceCustomization(state: CustomizerState): number {
  const shape = CUSTOM_SHAPES.find((s) => s.id === state.shape) ?? CUSTOM_SHAPES[0];
  const size = CUSTOM_SIZES.find((s) => s.id === state.size) ?? CUSTOM_SIZES[0];
  const finish = CUSTOM_FINISHES.find((f) => f.id === state.finish) ?? CUSTOM_FINISHES[0];
  const glass = CUSTOM_GLASS.find((g) => g.id === state.glass) ?? CUSTOM_GLASS[0];
  const mount = CUSTOM_MOUNTS.find((m) => m.id === state.mount) ?? CUSTOM_MOUNTS[0];

  const extrasTotal = state.extras.reduce((total, id) => {
    const extra = CUSTOM_EXTRAS.find((item) => item.id === id);
    return total + (extra?.addCents ?? 0);
  }, 0);

  return (
    shape.baseCents + size.addCents + finish.addCents + glass.addCents + mount.addCents + extrasTotal
  );
}

export function customizationSummary(state: CustomizerState): { label: string; value: string }[] {
  const shape = CUSTOM_SHAPES.find((s) => s.id === state.shape);
  const size = CUSTOM_SIZES.find((s) => s.id === state.size);
  const finish = CUSTOM_FINISHES.find((f) => f.id === state.finish);
  const glass = CUSTOM_GLASS.find((g) => g.id === state.glass);
  const mount = CUSTOM_MOUNTS.find((m) => m.id === state.mount);
  const options = [
    { label: "Silhouette", value: shape?.name ?? "" },
    { label: "Proportions", value: size ? `${size.name} · ${size.dims}` : "" },
    { label: "Finish", value: finish?.name ?? "" },
    { label: "Glass", value: glass?.name ?? "" },
    { label: "Mounting", value: mount?.name ?? "" },
  ];

  if (state.extras.length > 0) {
    options.push({
      label: "Atelier details",
      value: state.extras
        .map((id) => CUSTOM_EXTRAS.find((item) => item.id === id)?.name ?? id)
        .join(", "),
    });
  }
  if (state.engraving.trim()) {
    options.push({ label: "Engraving", value: `“${state.engraving.trim()}”` });
  }
  return options;
}

const SHAPE_IMAGES: Record<ShapeKey, string> = {
  arch: "https://images.pexels.com/photos/5644711/pexels-photo-5644711.jpeg?auto=compress&cs=tinysrgb&w=1200",
  round:
    "https://images.pexels.com/photos/10432207/pexels-photo-10432207.jpeg?auto=compress&cs=tinysrgb&w=1200",
  rect: "https://images.pexels.com/photos/15913610/pexels-photo-15913610.jpeg?auto=compress&cs=tinysrgb&w=1200",
  oval: "https://images.pexels.com/photos/8681047/pexels-photo-8681047.jpeg?auto=compress&cs=tinysrgb&w=1200",
  scallop:
    "https://images.pexels.com/photos/37711147/pexels-photo-37711147.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

export function customPreviewImage(state: CustomizerState): string {
  return SHAPE_IMAGES[state.shape] ?? SHAPE_IMAGES.arch;
}

export function customLeadTime(state: CustomizerState): string {
  if (state.size === "monumental") return "12–16 weeks in the atelier";
  if (state.size === "grand") return "10–14 weeks in the atelier";
  return "8–10 weeks in the atelier";
}
