import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource-variable/inter/index.css";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Event Decorators in Vizag`,
    template: `%s | ${site.name}`,
  },
  description:
    "Premium engagement, haldi, mehendi, wedding, Vinayaka pooja and birthday decorations in Visakhapatnam (Vizag). Explore designs, customise your decor and get a quote.",
  keywords: [
    "event decorators in Vizag",
    "engagement decorations Visakhapatnam",
    "haldi decoration Vizag",
    "wedding decor Vizag",
    "birthday decorators Vizag",
    "Vinayaka pooja decoration Vizag",
    "mehendi decor Visakhapatnam",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    // TODO: add an Open Graph image (1200×630) at src/app/opengraph-image.jpg once photos are ready.
  },
};

export const viewport: Viewport = {
  themeColor: "#F8F5F0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body className="min-h-svh">{children}</body>
    </html>
  );
}
