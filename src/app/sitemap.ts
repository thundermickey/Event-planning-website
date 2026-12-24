import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Add each new page here as it is built (celebration pages, designs, contact…).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/customise`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
