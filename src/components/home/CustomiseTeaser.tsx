import Link from "next/link";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";

const optionIcons: Array<{ label: string; path: string }> = [
  { label: "Change backdrop", path: "M2 2h14v14H2z" },
  { label: "Change flower colours", path: "M9 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM9 1v3M9 14v3M1 9h3M14 9h3" },
  { label: "Add a welcome board", path: "M3 2h12v9H3zM6 11l-2 6M12 11l2 6" },
  { label: "Change seating", path: "M3 15V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v7M2 11h14" },
  { label: "Add lighting", path: "M9 1v4M6 8a3 3 0 1 0 6 0 3 3 0 1 0-6 0M7 13h4M8 16h2" },
  { label: "Add decorative elements", path: "M9 2v14M2 9h14" },
];

export function CustomiseTeaser() {
  return (
    <section className="bg-charcoal px-5 py-20 text-ivory sm:px-10 sm:py-[104px]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-12 lg:gap-[72px]">
        <Reveal className="relative min-w-0 flex-[1.3_1_520px]">
          <PhotoSlot photo={{ alt: "Featured design — The Ivory Affair", tint: "#3A3631" }} className="aspect-[4/3]" darkTint sizes="(min-width: 1024px) 700px, 100vw" />
          <div className="absolute bottom-6 left-6 w-[260px] bg-ivory p-5 text-charcoal shadow-[0_18px_40px_rgba(0,0,0,0.25)]">
            <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-gold-ink">Customising</p>
            <p className="mb-3.5 font-serif text-[22px]">The Ivory Affair</p>
            <dl className="flex flex-col gap-2.5 text-[13px]">
              <div className="flex justify-between"><dt>Backdrop</dt><dd className="text-ink-soft">Premium floral</dd></div>
              <div className="flex items-center justify-between">
                <dt>Flowers</dt>
                <dd className="flex gap-1" aria-label="Ivory, pink and gold">
                  <span className="h-3.5 w-3.5 rounded-full border border-[#CDBFAD] bg-[#F4ECDF]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#E7A3B5]" />
                  <span className="h-3.5 w-3.5 rounded-full bg-gold" />
                </dd>
              </div>
              <div className="flex justify-between"><dt>Welcome board</dt><dd className="text-ink-soft">Added</dd></div>
            </dl>
          </div>
        </Reveal>

        <Reveal className="min-w-0 flex-[1_1_380px]" delay={120}>
          <p className="eyebrow mb-5 text-gold">Make It Yours</p>
          <h2 className="font-serif text-[40px] font-medium leading-[1.05] sm:text-[56px]">Your Imagination. Your Celebration.</h2>
          <p className="mb-9 mt-6 text-base leading-relaxed text-[#D9D2C7]">
            Found something you love? Make it yours. Change the colours, flowers, backdrop and details to create a celebration that feels uniquely yours.
          </p>
          <ul className="mb-10 grid grid-cols-1 gap-x-6 text-sm sm:grid-cols-2">
            {optionIcons.map((item) => (
              <li key={item.label} className="flex items-center gap-3 border-t border-line-dark py-3.5">
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d={item.path} fill="none" stroke="#B79A68" strokeWidth="1.3" />
                </svg>
                {item.label}
              </li>
            ))}
          </ul>
          <Link href="/customise" className="btn bg-gold font-semibold text-charcoal hover:bg-[#C6AC7E]">Start Customising</Link>
        </Reveal>
      </div>
    </section>
  );
}
