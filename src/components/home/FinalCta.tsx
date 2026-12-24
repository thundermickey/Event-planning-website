import Link from "next/link";
import { PhotoSlot } from "@/components/ui/PhotoSlot";

export function FinalCta() {
  return (
    <section id="plan" className="relative h-[600px] overflow-hidden bg-[#3B352E] text-white">
      <PhotoSlot photo={{ alt: "Full-width celebration", tint: "#4A4239" }} fill darkTint sizes="100vw" />
      <div className="pointer-events-none absolute inset-0 bg-[rgba(28,25,22,0.48)]" />
      <div className="relative mx-auto flex h-full max-w-[900px] flex-col items-center justify-center px-5 text-center sm:px-10">
        <h2 className="font-serif text-[44px] font-medium leading-[1.02] sm:text-[68px]">Let&apos;s Make Your Next Celebration Unforgettable.</h2>
        <p className="mb-10 mt-6 text-lg leading-relaxed text-[#F1EBE2]">Tell us what you&apos;re dreaming of. We&apos;ll help you bring it to life.</p>
        <div className="flex flex-wrap justify-center gap-4">
          {/* TODO: point to /contact once the enquiry page is built. */}
          <Link href="/customise" className="btn bg-ivory text-charcoal hover:bg-white">Start Your Enquiry</Link>
          <Link href="/#designs" className="btn border border-white/75 text-white hover:bg-white/10">Explore Designs</Link>
        </div>
      </div>
    </section>
  );
}
