"use client";

import Link from "next/link";
import { useRef } from "react";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SectionHeading } from "@/components/home/SectionHeading";
import { featuredDesigns } from "@/lib/content";
import { formatINR } from "@/lib/pricing";

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
      <path d={dir === "left" ? "M15 6H2M6 1L1 6l5 5" : "M1 6h13M10 1l5 5-5 5"} fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function FeaturedDesigns() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * 344, behavior: "smooth" });

  return (
    <section id="designs" className="bg-beige px-5 py-20 sm:px-10 sm:py-[104px]">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading eyebrow="Featured Designs" title="Designed to Make You Feel Something." tone="beige">
          <div className="flex items-center gap-6">
            <Link href="/customise" className="text-sm underline underline-offset-[6px] hover:text-gold-ink-deep">Explore all designs</Link>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => scroll(-1)} aria-label="Previous designs" className="flex h-12 w-12 items-center justify-center border border-charcoal hover:bg-charcoal hover:text-ivory">
                <Arrow dir="left" />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="More designs" className="flex h-12 w-12 items-center justify-center border border-charcoal hover:bg-charcoal hover:text-ivory">
                <Arrow dir="right" />
              </button>
            </div>
          </div>
        </SectionHeading>

        <div ref={track} className="scroller -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0">
          {featuredDesigns.map((design) => (
            <article key={design.name} className="w-[280px] flex-none snap-start sm:w-[320px]">
              {/* TODO: link to the design detail page (e.g. /designs/the-ivory-affair) once built. */}
              <Link href="/customise" className="group block" aria-label={`Explore ${design.name}`}>
                <PhotoSlot photo={design.photo} className="aspect-[4/5]" sizes="320px" zoom />
              </Link>
              <p className="eyebrow mb-1.5 mt-[18px] text-gold-ink-deep">{design.category}</p>
              <h3 className="font-serif text-[30px] font-medium">{design.name}</h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-ink-muted">{design.description}</p>
              <div className="flex items-center justify-between border-t border-[#CDBFAD] pt-3.5 text-[13px]">
                <span>From {design.startingPrice ? formatINR(design.startingPrice) : "[₹ PRICE]"}</span>
                <Link href="/customise" className="font-medium underline underline-offset-4">Explore Design</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
