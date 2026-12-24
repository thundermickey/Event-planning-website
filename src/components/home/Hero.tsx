import Link from "next/link";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { site } from "@/lib/site";

/**
 * Full-bleed hero. To use a muted looping video instead of a photo, replace
 * the PhotoSlot with:
 *   <video className="absolute inset-0 h-full w-full object-cover" src="/hero.mp4"
 *          autoPlay muted loop playsInline poster="/photos/hero.webp" />
 */
export function Hero() {
  return (
    <section aria-label="Welcome" className="relative h-[88svh] min-h-[600px] max-h-[900px] overflow-hidden bg-[#3B352E] text-white">
      <PhotoSlot
        photo={{ alt: "Hero (photo or muted video): engagement stage", tint: "#4A4239" }}
        fill
        className="animate-fade"
        labelPosition="top-right"
        darkTint
        priority
      />
      <div className="pointer-events-none absolute inset-0 bg-[rgba(28,25,22,0.4)]" />

      <div className="relative mx-auto flex h-full max-w-[1360px] flex-col justify-end px-5 pb-20 sm:px-10 sm:pb-[88px]">
        <p className="eyebrow mb-6 animate-rise text-[#E9DCC4] [animation-delay:200ms]">ELEVEN:11 ADORN DECORS</p>
        <h1 className="max-w-[880px] animate-rise font-serif text-[52px] font-medium leading-none tracking-[-0.01em] [animation-delay:200ms] sm:text-[76px] lg:text-[96px]">
          Some Moments Deserve More Than Ordinary.
        </h1>
        <p className="mt-7 max-w-[520px] animate-rise text-lg leading-relaxed text-[#F1EBE2] [animation-delay:450ms]">
          Thoughtfully designed celebrations, beautifully adorned with details that make every moment unforgettable.
        </p>
        <div className="mt-10 flex animate-rise flex-wrap gap-4 [animation-delay:650ms]">
          <Link href="/#designs" className="btn bg-ivory text-charcoal hover:bg-white">Explore Our Designs</Link>
          <Link href="/#plan" className="btn border border-white/75 text-white hover:bg-white/10">Plan Your Celebration</Link>
        </div>
      </div>

      <p className="absolute bottom-[92px] right-10 hidden font-serif text-2xl italic text-[#E9DCC4] lg:block">{site.tagline}</p>
    </section>
  );
}
