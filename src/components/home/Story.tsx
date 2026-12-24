import Link from "next/link";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";

export function Story() {
  return (
    <section id="story" className="bg-ivory px-5 py-20 sm:px-10 sm:py-[104px]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-12 lg:gap-[72px]">
        <Reveal className="min-w-0 flex-[1_1_360px]">
          <p className="eyebrow mb-5 text-gold-ink">Our Story</p>
          <h2 className="font-serif text-[40px] font-medium leading-[1.05] sm:text-[60px]">Every Celebration Has a Story.</h2>
          <p className="mb-10 mt-7 max-w-[440px] text-[17px] leading-relaxed text-ink-soft">
            From intimate family gatherings to grand celebrations, we create decor experiences that reflect your personality, your traditions and your vision.
          </p>
          {/* TODO: point to /our-story once that page exists. */}
          <Link href="/#story" className="btn border border-charcoal hover:bg-charcoal hover:text-ivory">Discover Eleven:11</Link>
        </Reveal>

        <Reveal className="grid min-w-0 flex-[1.5_1_520px] grid-cols-2 grid-rows-[200px_200px] gap-4 sm:grid-rows-[260px_260px]" delay={120}>
          <div className="group row-span-2">
            <PhotoSlot photo={{ alt: "Elegant engagement setup", tint: "#D9CDBD" }} className="h-full" labelPosition="bottom-left" sizes="(min-width: 1024px) 380px, 50vw" zoom />
          </div>
          <div className="group">
            <PhotoSlot photo={{ alt: "Traditional pooja decoration", tint: "#E4D6C0" }} className="h-full" labelPosition="bottom-left" sizes="(min-width: 1024px) 380px, 50vw" zoom />
          </div>
          <div className="group">
            <PhotoSlot photo={{ alt: "Floral haldi setup", tint: "#E6D7AE" }} className="h-full" labelPosition="bottom-left" sizes="(min-width: 1024px) 380px, 50vw" zoom />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
