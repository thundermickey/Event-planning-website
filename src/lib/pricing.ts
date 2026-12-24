/**
 * Customiser catalogue and price engine.
 *
 * All prices are in rupees. The figures below are SAMPLE prices taken from
 * the website brief (₹20,000 base, ₹5,000 floral upgrade, ₹8,000 premium
 * backdrop, ₹2,000 welcome board, ₹3,000 lighting upgrade); the rest are
 * placeholders. The admin dashboard (Supabase) will replace this file as
 * the source of truth — keep the shapes the same and only the data source
 * changes.
 */

export type OptionGroup = "backdrop" | "flower" | "seating" | "lighting";

export type Option = { id: string; label: string; price: number };

export type Palette = {
  id: string;
  label: string;
  /** Backdrop / fabric base colour. */
  main: string;
  /** Drapes and outlines. */
  accent: string;
  /** Main flower colour. */
  flower: string;
  /** Secondary flower colour. */
  flower2: string;
  price: number;
};

export type Selection = {
  backdrop: string;
  flower: string;
  palette: string;
  seating: string;
  lighting: string;
  extras: string[];
};

export type BaseDesign = {
  id: string;
  name: string;
  category: string;
  price: number;
  /** Two colours for the thumbnail swatch. */
  swatch: [string, string];
  defaults: Selection;
};

export const events = [
  "Engagement",
  "Haldi",
  "Mehendi",
  "Wedding",
  "Reception",
  "Vinayaka Pooja",
  "Birthday",
  "Other",
] as const;

export type EventType = (typeof events)[number];

export const baseDesigns: BaseDesign[] = [
  {
    id: "ivory",
    name: "The Ivory Affair",
    category: "Engagement",
    price: 20000,
    swatch: ["#F4ECDF", "#B79A68"],
    defaults: { backdrop: "premium", flower: "roses", palette: "ivory", seating: "traditional", lighting: "fairy", extras: ["welcome"] },
  },
  {
    id: "marigold",
    name: "The Marigold Celebration",
    category: "Haldi",
    price: 18000,
    swatch: ["#FBF0CF", "#D9A521"],
    defaults: { backdrop: "fabric", flower: "marigold", palette: "yellow", seating: "traditional", lighting: "warm", extras: ["swing"] },
  },
  {
    id: "royal",
    name: "The Royal Bloom",
    category: "Wedding & Reception",
    price: 45000,
    swatch: ["#F3E3DC", "#9E2B2B"],
    defaults: { backdrop: "floral", flower: "roses", palette: "red", seating: "sofa", lighting: "stage", extras: ["arch", "entrance"] },
  },
];

/** Which base design to suggest for each event. */
export const suggestedBase: Record<EventType, string> = {
  Engagement: "ivory",
  Haldi: "marigold",
  Mehendi: "marigold",
  Wedding: "royal",
  Reception: "royal",
  "Vinayaka Pooja": "marigold",
  Birthday: "ivory",
  Other: "ivory",
};

export const options: Record<OptionGroup, Option[]> = {
  backdrop: [
    { id: "fabric", label: "Fabric", price: 0 },
    { id: "floral", label: "Floral", price: 5000 },
    { id: "wooden", label: "Wooden", price: 4000 },
    { id: "printed", label: "Printed", price: 3000 },
    { id: "premium", label: "Premium customised", price: 8000 },
  ],
  flower: [
    { id: "marigold", label: "Marigold", price: 2000 },
    { id: "roses", label: "Roses", price: 5000 },
    { id: "carnations", label: "Carnations", price: 3000 },
    { id: "orchids", label: "Orchids", price: 9000 },
    { id: "mixed", label: "Mixed flowers", price: 6000 },
    { id: "artificial", label: "Artificial", price: 0 },
  ],
  seating: [
    { id: "traditional", label: "Traditional seating", price: 0 },
    { id: "sofa", label: "Couple sofa", price: 3000 },
    { id: "chairs", label: "Decorative chairs", price: 2000 },
    { id: "custom", label: "Custom seating", price: 5000 },
  ],
  lighting: [
    { id: "warm", label: "Warm lighting", price: 0 },
    { id: "fairy", label: "Fairy lights", price: 3000 },
    { id: "hanging", label: "Hanging lights", price: 4000 },
    { id: "stage", label: "Stage lighting", price: 6000 },
  ],
};

export const extras: Option[] = [
  { id: "welcome", label: "Welcome board", price: 2000 },
  { id: "arch", label: "Floral arch", price: 6000 },
  { id: "swing", label: "Decorative swing", price: 5000 },
  { id: "entrance", label: "Entrance setup", price: 7000 },
  { id: "table", label: "Table decor", price: 2500 },
  { id: "booth", label: "Photo booth", price: 6000 },
  { id: "sign", label: "Personalised name signage", price: 1500 },
];

export const palettes: Palette[] = [
  { id: "ivory", label: "Ivory", main: "#F4ECDF", accent: "#D8C7AC", flower: "#FBF7F0", flower2: "#E3CFAE", price: 0 },
  { id: "white", label: "White", main: "#FFFFFF", accent: "#D9D4CC", flower: "#FFFFFF", flower2: "#E9E4DC", price: 0 },
  { id: "red", label: "Red", main: "#F3E3DC", accent: "#9E2B2B", flower: "#B23A3A", flower2: "#D96B5F", price: 0 },
  { id: "pink", label: "Pink", main: "#F8E8EC", accent: "#D98CA0", flower: "#E7A3B5", flower2: "#F4C9D3", price: 0 },
  { id: "yellow", label: "Yellow", main: "#FBF0CF", accent: "#D9A521", flower: "#F0B62E", flower2: "#F7D46A", price: 0 },
  { id: "lavender", label: "Lavender", main: "#EEE8F5", accent: "#9C86BF", flower: "#B7A2D6", flower2: "#D8CBEA", price: 0 },
  { id: "peach", label: "Peach", main: "#FBEBDD", accent: "#E49A73", flower: "#F2B08E", flower2: "#F8CDB2", price: 0 },
  { id: "green", label: "Green", main: "#EAF0E4", accent: "#6F8D66", flower: "#F7F4EC", flower2: "#A9C19C", price: 0 },
  { id: "custom", label: "Custom", main: "#F6ECE4", accent: "#B79A68", flower: "#D98CA0", flower2: "#F0B62E", price: 1500 },
];

export const groupTitles: Record<OptionGroup, string> = {
  backdrop: "Backdrop",
  flower: "Flowers",
  seating: "Seating",
  lighting: "Lighting",
};

const byId = <T extends { id: string }>(list: T[], id: string): T => {
  const found = list.find((item) => item.id === id);
  if (!found) throw new Error(`Unknown option: ${id}`);
  return found;
};

export const getBase = (id: string) => byId(baseDesigns, id);
export const getOption = (group: OptionGroup, id: string) => byId(options[group], id);
export const getExtra = (id: string) => byId(extras, id);
export const getPalette = (id: string) => byId(palettes, id);

export type EstimateLine = { label: string; amount: number };

export type Estimate = {
  base: number;
  lines: EstimateLine[];
  upgrades: number;
  total: number;
};

/** Calculates the indicative estimate from the stored prices. */
export function calculateEstimate(baseId: string, selection: Selection): Estimate {
  const base = getBase(baseId);
  const lines: EstimateLine[] = [{ label: `Base — ${base.name}`, amount: base.price }];

  (Object.keys(options) as OptionGroup[]).forEach((group) => {
    const option = getOption(group, selection[group]);
    if (option.price > 0) lines.push({ label: option.label, amount: option.price });
  });

  const palette = getPalette(selection.palette);
  if (palette.price > 0) lines.push({ label: "Custom colour combination", amount: palette.price });

  selection.extras.forEach((id) => {
    const extra = getExtra(id);
    lines.push({ label: extra.label, amount: extra.price });
  });

  const total = lines.reduce((sum, line) => sum + line.amount, 0);
  return { base: base.price, lines, upgrades: lines.length - 1, total };
}

/** Formats rupees with Indian digit grouping, e.g. ₹1,25,000. */
export const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
