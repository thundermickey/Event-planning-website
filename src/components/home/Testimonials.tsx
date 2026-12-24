"use client";

import { useRef, useState } from "react";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { testimonials, type Testimonial } from "@/lib/content";

const TEMPLATE: Testimonial[] = [1, 2, 3].map(() => ({
  name: "[Customer name, if approved]",
  eventType: "[Event type]",
  review: "[A verified customer review appears here once it is added and approved.]",
}));

/**
 * Verified reviews carousel. With no reviews yet, it shows a clearly
 * labelled template in development and renders nothing in production,
 * so no placeholder or invented feedback is ever published.
 */
export function Testimonials() {
  const isTemplate = testimonials.length === 0;
  const reviews = isTemplate ? TEMPLATE : testimonials;
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  if (isTemplate && process.env.NODE_ENV === "production") return null;

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + reviews.length) % reviews.length);
  const review = reviews[index];

  return (
    <section aria-roledescription="carousel" aria-label="Customer reviews" className="bg-ivory px-5 py-20 sm:px-10 sm:py-[104px]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 text-gold-ink">Kind Words</p>
            <h2 className="font-serif text-[40px] font-medium leading-[1.05] sm:text-[60px]">Words That Make Us Smile.</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="flex h-[52px] w-[52px] items-center justify-center border border-charcoal hover:bg-charcoal hover:text-ivory">
              <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M15 6H2M6 1L1 6l5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next review" className="flex h-[52px] w-[52px] items-center justify-center border border-charcoal hover:bg-charcoal hover:text-ivory">
              <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6h13M10 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          className="flex flex-wrap items-start gap-10 border border-beige bg-white p-8 sm:p-12"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          {(review.photo || isTemplate) && (
            <PhotoSlot photo={review.photo ?? { alt: "Customer", tint: "#E9E0D5" }} className="h-24 w-24 flex-none rounded-full" sizes="96px" />
          )}
          <div className="min-w-0 flex-[1_1_400px]">
            {isTemplate && (
              <p className="mb-[18px] inline-block bg-[#F3ECE0] px-2.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-ink-deep">
                Template · review {index + 1} of {reviews.length} · shown in development only
              </p>
            )}
            <blockquote className="font-serif text-[26px] italic leading-snug sm:text-[32px]">{review.review}</blockquote>
            <p className="mt-6 text-sm text-ink-soft">
              {review.name ? `${review.name} · ` : ""}
              {review.eventType}
            </p>
          </div>
        </div>

        <div className="mt-5 flex gap-1">
          {reviews.map((_, i) => (
            <button key={i} type="button" onClick={() => setIndex(i)} aria-label={`Show review ${i + 1}`} aria-current={i === index} className="flex h-11 w-11 items-center justify-center">
              <span className={`block h-0.5 w-7 ${i === index ? "bg-charcoal" : "bg-[#CFC4B6]"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
