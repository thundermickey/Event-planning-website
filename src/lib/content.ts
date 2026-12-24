/**
 * Home page content.
 *
 * Every `image` is optional. Until a real Eleven:11 photo is added, the site
 * shows a labelled photo placeholder in its place. Put photos in /public
 * (e.g. /public/photos/engagement-1.webp) and set `image` to that path.
 * Only use photos of real Eleven:11 work in the gallery.
 */

export type Photo = {
  /** Path under /public, e.g. "/photos/engagement-1.webp". */
  image?: string;
  /** Describes the photo for screen readers and the placeholder label. */
  alt: string;
  /** Placeholder background colour while there is no photo. */
  tint: string;
};

export type Category = {
  name: string;
  description: string;
  /** Layout in the home page mosaic. */
  size: "large" | "wide" | "tall" | "single";
  photo: Photo;
};

export const homeCategories: Category[] = [
  { name: "Engagements", description: "Couple stages, floral backdrops and ring-ceremony setups.", size: "large", photo: { alt: "Engagement stage", tint: "#D9CDBD" } },
  { name: "Haldi", description: "Marigold drapes, floral seating and sunlit yellow corners.", size: "single", photo: { alt: "Haldi decor", tint: "#E6D7AE" } },
  { name: "Mehendi", description: "Colourful florals, low seating and playful photo areas.", size: "single", photo: { alt: "Mehendi decor", tint: "#DCCBC4" } },
  { name: "Wedding & Reception", description: "Mandaps, reception stages and grand entrances.", size: "wide", photo: { alt: "Wedding stage", tint: "#D4C6B6" } },
  { name: "Vinayaka Pooja", description: "Traditional florals framing the idol and mandap.", size: "tall", photo: { alt: "Vinayaka pooja decoration", tint: "#E4D6C0" } },
  { name: "Birthdays", description: "Themed backdrops and personal touches for every age.", size: "single", photo: { alt: "Birthday decor", tint: "#DDD0C2" } },
  { name: "Anniversaries", description: "Intimate settings for the years worth celebrating.", size: "single", photo: { alt: "Anniversary decor", tint: "#D6C9C9" } },
  { name: "Baby Showers", description: "Soft palettes, florals and keepsake photo corners.", size: "single", photo: { alt: "Baby shower decor", tint: "#E3D5CC" } },
  { name: "Housewarming", description: "Welcoming entrances and graceful pooja decor at home.", size: "wide", photo: { alt: "Housewarming decor", tint: "#D9CDBD" } },
  { name: "Surprise Decor", description: "Rooms transformed quietly, revealed beautifully.", size: "single", photo: { alt: "Surprise room setup", tint: "#CFC3B4" } },
];

export type FeaturedDesign = {
  name: string;
  category: string;
  description: string;
  /** Starting price in rupees, set by the admin. Leave undefined to show a placeholder. */
  startingPrice?: number;
  photo: Photo;
};

/** Sample design names from the brief — rename freely. */
export const featuredDesigns: FeaturedDesign[] = [
  { name: "The Ivory Affair", category: "Engagement", description: "Ivory florals, soft drapes and candlelit warmth for a graceful ring ceremony.", photo: { alt: "The Ivory Affair design", tint: "#CFC1AE" } },
  { name: "The Marigold Celebration", category: "Haldi", description: "Layers of marigold, brass and sunshine-yellow textiles for a joyful morning.", photo: { alt: "The Marigold Celebration design", tint: "#D9C69A" } },
  { name: "The Royal Bloom", category: "Wedding & Reception", description: "A grand floral stage in deep reds and gold, made for the big entrance.", photo: { alt: "The Royal Bloom design", tint: "#CDB5AA" } },
  { name: "The Garden Romance", category: "Mehendi", description: "Hanging greens, pastel blooms and swings for an easy garden-party feel.", photo: { alt: "The Garden Romance design", tint: "#C7C6AE" } },
  { name: "The Traditional Charm", category: "Vinayaka Pooja", description: "Jasmine, marigold and banana-leaf detailing around a serene mandap.", photo: { alt: "The Traditional Charm design", tint: "#D6C3A2" } },
  { name: "The Sunset Soiree", category: "Anniversary", description: "Peach and amber florals under warm light for an evening to remember.", photo: { alt: "The Sunset Soiree design", tint: "#D8BBA5" } },
];

export const galleryFilters = [
  { key: "all", label: "All" },
  { key: "engagement", label: "Engagement" },
  { key: "haldi", label: "Haldi" },
  { key: "mehendi", label: "Mehendi" },
  { key: "pooja", label: "Pooja" },
  { key: "wedding", label: "Wedding" },
  { key: "birthday", label: "Birthday" },
  { key: "other", label: "Other Celebrations" },
] as const;

export type GalleryKey = Exclude<(typeof galleryFilters)[number]["key"], "all">;

export type GalleryItem = {
  key: GalleryKey;
  categoryLabel: string;
  /** Design name for this completed project. */
  designName: string;
  /** Placeholder height in px (the masonry layout uses varied heights). */
  height: number;
  photo: Photo;
};

/** Completed Eleven:11 projects. Replace placeholders with real work only. */
export const galleryItems: GalleryItem[] = [
  { key: "engagement", categoryLabel: "Engagement", designName: "[Design name]", height: 300, photo: { alt: "Engagement project", tint: "#D9CDBD" } },
  { key: "haldi", categoryLabel: "Haldi", designName: "[Design name]", height: 240, photo: { alt: "Haldi project", tint: "#E6D7AE" } },
  { key: "pooja", categoryLabel: "Pooja", designName: "[Design name]", height: 260, photo: { alt: "Pooja project", tint: "#E4D6C0" } },
  { key: "wedding", categoryLabel: "Wedding", designName: "[Design name]", height: 300, photo: { alt: "Wedding project", tint: "#D4C6B6" } },
  { key: "mehendi", categoryLabel: "Mehendi", designName: "[Design name]", height: 240, photo: { alt: "Mehendi project", tint: "#DCCBC4" } },
  { key: "birthday", categoryLabel: "Birthday", designName: "[Design name]", height: 300, photo: { alt: "Birthday project", tint: "#DDD0C2" } },
  { key: "engagement", categoryLabel: "Engagement", designName: "[Design name]", height: 260, photo: { alt: "Engagement project", tint: "#CFC3B4" } },
  { key: "other", categoryLabel: "Anniversary", designName: "[Design name]", height: 240, photo: { alt: "Anniversary project", tint: "#D6C9C9" } },
];

export const howItWorks = [
  { number: "01", title: "Discover", text: "Explore our designs and find inspiration." },
  { number: "02", title: "Personalise", text: "Customise colours, flowers, layouts and decorative details." },
  { number: "03", title: "Plan", text: "Share your requirements, budget, date and venue." },
  { number: "04", title: "Celebrate", text: "Our team brings your vision to life." },
];

export type Testimonial = {
  /** Only include the name if the customer approved it. */
  name?: string;
  eventType: string;
  review: string;
  photo?: Photo;
};

/**
 * Verified customer reviews only — never invent reviews.
 * While this list is empty, the reviews section shows a labelled template
 * during development (`npm run dev`) and is hidden in production builds.
 */
export const testimonials: Testimonial[] = [];
