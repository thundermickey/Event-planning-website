import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  title: ReactNode;
  link?: { label: string; href: string };
  /** Eyebrow colour: gold-ink on ivory, gold-ink-deep on beige, gold on charcoal. */
  tone?: "ivory" | "beige" | "dark";
  children?: ReactNode;
  className?: string;
};

export function SectionHeading({ eyebrow, title, link, tone = "ivory", children, className }: Props) {
  const eyebrowColour = { ivory: "text-gold-ink", beige: "text-gold-ink-deep", dark: "text-gold" }[tone];
  return (
    <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-6", className)}>
      <div>
        <p className={cn("eyebrow mb-4", eyebrowColour)}>{eyebrow}</p>
        <h2 className="max-w-[680px] font-serif text-[40px] font-medium leading-[1.05] sm:text-[60px]">{title}</h2>
      </div>
      {link && (
        <Link href={link.href} className="text-sm underline underline-offset-[6px] hover:text-gold-ink">
          {link.label}
        </Link>
      )}
      {children}
    </div>
  );
}
