"use client";

import { useEffect, useRef, useState } from "react";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SectionHeading } from "@/components/home/SectionHeading";
import { galleryFilters, galleryItems } from "@/lib/content";
import { cn } from "@/lib/cn";

type FilterKey = (typeof galleryFilters)[number]["key"];

export function OurWork() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);

  const items = galleryItems.filter((item) => filter === "all" || item.key === filter);
  const current = openIndex === null ? null : items[openIndex];

  const step = (dir: 1 | -1) =>
    setOpenIndex((index) => (index === null ? null : (index + dir + items.length) % items.length));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) dialog.showModal();
    if (openIndex === null && dialog.open) dialog.close();
  }, [openIndex]);

  return (
    <section id="work" className="bg-ivory px-5 py-20 sm:px-10 sm:py-[104px]">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeading
          eyebrow="Our Work"
          title="Moments We've Adorned."
          link={{ label: "View full portfolio", href: "/#work" }}
          className="mb-7"
        />

        <div role="group" aria-label="Filter projects" className="mb-9 flex flex-wrap gap-2">
          {galleryFilters.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "min-h-11 border border-charcoal px-[18px] text-[13px] transition-colors",
                filter === f.key ? "bg-charcoal text-ivory" : "hover:bg-beige",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-4">
          {items.map((item, index) => (
            <figure key={`${item.key}-${index}-${item.photo.tint}`} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Open ${item.categoryLabel} project`}
                className="group block w-full text-left"
              >
                <PhotoSlot photo={item.photo} className="w-full" style={{ height: item.height }} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" zoom />
                <span className="sr-only">{item.designName}</span>
              </button>
              <figcaption className="pt-2.5 text-xs text-ink-soft">
                <span className="tracking-[0.15em] text-gold-ink uppercase">{item.categoryLabel}</span> · {item.designName}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Project photo"
        onClose={() => setOpenIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpenIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-[rgba(20,18,16,0.88)]"
      >
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-5 p-4 text-ivory sm:p-10">
            <div className="flex w-full max-w-[1100px] items-center justify-between">
              <p className="text-sm">
                <span className="eyebrow text-gold">{current.categoryLabel}</span>
                <span className="ml-3 font-serif text-xl">{current.designName}</span>
              </p>
              <button type="button" onClick={() => setOpenIndex(null)} aria-label="Close" className="flex h-11 w-11 items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
            </div>
            <PhotoSlot photo={current.photo} className="aspect-[4/3] w-full max-w-[1100px] max-h-[75vh]" sizes="1100px" />
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="flex h-12 w-12 items-center justify-center border border-ivory/60">
                <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M15 6H2M6 1L1 6l5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="flex h-12 w-12 items-center justify-center border border-ivory/60">
                <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
