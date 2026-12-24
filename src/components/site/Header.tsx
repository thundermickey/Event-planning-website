"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { celebrationLinks, mainNav, site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { PhotoSlot } from "@/components/ui/PhotoSlot";

type HeaderProps = {
  /** "overlay" sits transparently over a full-bleed hero and turns solid on scroll. */
  variant?: "overlay" | "solid";
};

function Wordmark({ light }: { light: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={cn("flex flex-col leading-none transition-colors", light ? "text-white" : "text-charcoal")}
    >
      <span className="font-serif text-[30px] font-semibold tracking-[0.02em]">Eleven:11</span>
      <span className="mt-1.5 text-[9px] tracking-[0.5em]">ADORN DECORS</span>
    </Link>
  );
}

export function Header({ variant = "solid" }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus with Escape; close the mega-menu on outside click.
  useEffect(() => {
    if (!megaOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (megaOpen && megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [megaOpen, menuOpen]);

  // Stop the page scrolling behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = variant === "solid" || scrolled || megaOpen;
  const light = !solid;

  return (
    <>
      <header
        className={cn(
          "inset-x-0 top-0 z-50 transition-[height,background-color,box-shadow,border-color] duration-300",
          variant === "overlay" ? "fixed" : "sticky",
          solid
            ? "h-[72px] border-b border-beige bg-ivory shadow-[0_8px_24px_rgba(36,35,33,0.06)]"
            : "h-[88px] border-b border-transparent bg-transparent",
        )}
      >
        <div ref={megaRef} className="h-full" onMouseLeave={() => setMegaOpen(false)}>
          <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-10">
            <Wordmark light={light} />

            <nav aria-label="Main" className={cn("hidden items-center gap-9 text-sm lg:flex", light ? "text-white" : "text-charcoal")}>
              <Link href="/" className="hover:opacity-70">Home</Link>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="mega-menu"
                // A click right after the pointer arrives (which already opened
                // the menu on hover) keeps it open instead of snapping it shut.
                onClick={() => setMegaOpen((open) => (Date.now() - hoverOpenedAt.current < 600 ? true : !open))}
                onMouseEnter={() => {
                  hoverOpenedAt.current = Date.now();
                  setMegaOpen(true);
                }}
                className="flex items-center gap-1.5 py-3 hover:opacity-70"
              >
                Celebrations
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={cn("transition-transform", megaOpen && "rotate-180")}>
                  <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
              {mainNav.slice(1).map((item) => (
                <Link key={item.href} href={item.href} className="hover:opacity-70">{item.label}</Link>
              ))}
            </nav>

            <div className={cn("hidden items-center gap-6 text-sm lg:flex", light ? "text-white" : "text-charcoal")}>
              <Link href="/#plan" className="hover:opacity-70">Contact</Link>
              <Link
                href="/#plan"
                className={cn("btn min-h-11 px-5", light ? "bg-ivory text-charcoal" : "bg-charcoal text-ivory")}
              >
                Plan Your Celebration
              </Link>
            </div>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className={cn("flex h-11 w-11 items-center justify-center lg:hidden", light ? "text-white" : "text-charcoal")}
            >
              <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true">
                <path d="M0 2h26M0 9h26M8 16h18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          {megaOpen && (
            <div id="mega-menu" className="absolute inset-x-0 top-full hidden border-t border-beige bg-ivory shadow-[0_28px_48px_rgba(36,35,33,0.14)] lg:block">
              <div className="mx-auto flex max-w-[1360px] items-start gap-12 p-10">
                <div className="grid flex-1 grid-cols-3 gap-x-8 gap-y-3">
                  <p className="eyebrow col-span-3 mb-2 text-gold-ink">Celebrations</p>
                  {celebrationLinks.map((name) => (
                    <Link
                      key={name}
                      href="/#celebrations"
                      onClick={() => setMegaOpen(false)}
                      className="font-serif text-[23px] hover:text-gold-ink"
                    >
                      {name}
                    </Link>
                  ))}
                </div>
                {[
                  { title: "Featured: Haldi mornings", photo: { alt: "Haldi", tint: "#E2D3B5" } },
                  { title: "Featured: Engagement stages", photo: { alt: "Engagement", tint: "#D9CDBD" } },
                ].map((item) => (
                  <Link key={item.title} href="/#celebrations" onClick={() => setMegaOpen(false)} className="group block w-60 flex-none text-[13px]">
                    <PhotoSlot photo={item.photo} className="h-[170px] w-60" sizes="240px" zoom />
                    <span className="mt-2.5 block">{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {menuOpen && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[70] flex flex-col gap-7 overflow-y-auto bg-ivory p-5 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-serif text-[28px] font-semibold">Eleven:11</span>
            <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="flex h-11 w-11 items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M2 2l16 16M18 2L2 18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-col gap-3.5 font-serif text-4xl">
            {[...mainNav.slice(0, 1), { label: "Celebrations", href: "/#celebrations" }, ...mainNav.slice(1), { label: "Contact", href: "/#plan" }].map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-2 text-[13px]">
            {celebrationLinks.slice(0, 8).map((name) => (
              <Link key={name} href="/#celebrations" onClick={() => setMenuOpen(false)} className="border border-sand px-3.5 py-2.5">
                {name}
              </Link>
            ))}
          </div>
          <Link href="/#plan" onClick={() => setMenuOpen(false)} className="btn mt-auto bg-charcoal text-ivory">
            Plan Your Celebration
          </Link>
        </div>
      )}
    </>
  );
}
