/**
 * Brand and contact settings.
 *
 * Contact details are intentionally empty: add the real ones before launch.
 * Never fill these with made-up numbers or addresses — the site shows a
 * bracketed placeholder until a real value is set.
 */
export const site = {
  name: "Eleven:11 Adorn Decors",
  shortName: "Eleven:11",
  tagline: "Make a Wish. We'll Adorn It.",
  description:
    "Eleven:11 Adorn Decors is a celebration and event decor studio in Visakhapatnam (Vizag) designing engagements, haldi, mehendi, weddings, Vinayaka pooja and personal celebrations.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  city: "Visakhapatnam",
  region: "Andhra Pradesh",
  country: "IN",

  // TODO(owner): add real contact details.
  /** WhatsApp business number with country code, digits only, e.g. "91XXXXXXXXXX". */
  whatsappNumber: "",
  /** Business email address. */
  email: "",
  /** Instagram handle without the @. */
  instagram: "",
} as const;

/** A wa.me link with an optional pre-filled message, or null until a number is set. */
export function whatsappLink(message?: string): string | null {
  const digits = site.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Our Work", href: "/#work" },
  { label: "Customise", href: "/customise" },
  { label: "About", href: "/#story" },
] as const;

/** All celebration categories, used by the mega-menu, mobile menu and footer. */
export const celebrationLinks = [
  "Engagement",
  "Haldi",
  "Mehendi",
  "Wedding",
  "Reception",
  "Vinayaka Pooja",
  "Birthday",
  "Anniversary",
  "Baby Shower",
  "Housewarming",
  "Surprise Decorations",
  "Corporate Events",
] as const;
