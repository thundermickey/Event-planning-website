import Link from "next/link";
import { celebrationLinks, site, whatsappLink } from "@/lib/site";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/#story" },
  { label: "Our Work", href: "/#work" },
  { label: "Customise", href: "/customise" },
  { label: "How It Works", href: "/#how" },
  { label: "Contact", href: "/#plan" },
];

export function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="bg-charcoal px-5 pb-9 pt-20 text-sm text-[#D9D2C7] sm:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap gap-14 border-b border-line-dark pb-14">
          <div className="min-w-0 flex-[1.4_1_280px]">
            <div className="font-serif text-[40px] font-semibold leading-none text-ivory">Eleven:11</div>
            <div className="mt-1.5 text-[10px] tracking-[0.45em] text-ivory">ADORN DECORS</div>
            <p className="mb-3 mt-6 font-serif text-[22px] italic text-gold">{site.tagline}</p>
            <p className="max-w-[320px] leading-relaxed">
              A celebration and event decor studio in Visakhapatnam, turning personal occasions into beautifully designed experiences.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-[1_1_140px] flex-col gap-2.5">
            <p className="eyebrow mb-1.5 text-gold">Explore</p>
            {exploreLinks.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-ivory">{link.label}</Link>
            ))}
          </nav>

          <div className="flex-[1.6_1_280px]">
            <p className="eyebrow mb-4 text-gold">Celebrations</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {celebrationLinks.map((name) => (
                <Link key={name} href="/#celebrations" className="hover:text-ivory">{name}</Link>
              ))}
            </div>
          </div>

          <div className="flex flex-[1.2_1_220px] flex-col gap-2.5">
            <p className="eyebrow mb-1.5 text-gold">Contact</p>
            {wa ? (
              <a href={wa} className="hover:text-ivory">WhatsApp us</a>
            ) : (
              <span>WhatsApp: [Business number]</span>
            )}
            {site.email ? (
              <a href={`mailto:${site.email}`} className="hover:text-ivory">{site.email}</a>
            ) : (
              <span>Email: [Business email]</span>
            )}
            {site.instagram ? (
              <a href={`https://instagram.com/${site.instagram}`} className="hover:text-ivory">Instagram @{site.instagram}</a>
            ) : (
              <span>Instagram: @[handle]</span>
            )}
            <span>{site.city}, {site.region}</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 pt-7 text-xs text-[#A89F93]">
          <span>© {2026} {site.name}. All rights reserved.</span>
          <span className="flex gap-6">
            {/* TODO: add /privacy and /terms pages before launch. */}
            <Link href="/#top" className="hover:text-ivory">Privacy Policy</Link>
            <Link href="/#top" className="hover:text-ivory">Terms and Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
