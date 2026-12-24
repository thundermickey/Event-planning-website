import { Reveal } from "@/components/ui/Reveal";
import { howItWorks } from "@/lib/content";

export function HowItWorks() {
  return (
    <section id="how" className="bg-beige px-5 py-20 sm:px-10 sm:py-[104px]">
      <div className="mx-auto max-w-[1280px]">
        <p className="eyebrow mb-4 text-center text-gold-ink-deep">How It Works</p>
        <h2 className="mx-auto mb-16 max-w-[760px] text-center font-serif text-[40px] font-medium leading-[1.05] sm:text-[56px]">
          From Your Idea to an Unforgettable Celebration.
        </h2>
        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((step, index) => (
            <li key={step.number}>
              <Reveal className="border-t border-gold pt-6" delay={index * 120}>
                <div className="font-serif text-5xl leading-none text-gold-ink-deep">{step.number}</div>
                <h3 className="mb-2.5 mt-[18px] font-serif text-[28px] font-medium">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-ink-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
