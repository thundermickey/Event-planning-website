import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { Celebrations } from "@/components/home/Celebrations";
import { FeaturedDesigns } from "@/components/home/FeaturedDesigns";
import { CustomiseTeaser } from "@/components/home/CustomiseTeaser";
import { OurWork } from "@/components/home/OurWork";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCta } from "@/components/home/FinalCta";
import { site } from "@/lib/site";

// Local business structured data. Only verified details are included;
// add telephone, email and sameAs (Instagram) once they are in src/lib/site.ts.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  areaServed: site.city,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  ...(site.email ? { email: site.email } : {}),
  ...(site.whatsappNumber ? { telephone: `+${site.whatsappNumber}` } : {}),
  ...(site.instagram ? { sameAs: [`https://instagram.com/${site.instagram}`] } : {}),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
      />
      <Header variant="overlay" />
      <main id="top">
        <Hero />
        <Story />
        <Celebrations />
        <FeaturedDesigns />
        <CustomiseTeaser />
        <OurWork />
        <HowItWorks />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
