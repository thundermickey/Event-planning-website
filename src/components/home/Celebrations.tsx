import Link from "next/link";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { SectionHeading } from "@/components/home/SectionHeading";
import { homeCategories, type Category } from "@/lib/content";
import { cn } from "@/lib/cn";

const sizeClasses: Record<Category["size"], string> = {
  large: "sm:col-span-2 lg:row-span-2",
  wide: "sm:col-span-2",
  tall: "lg:row-span-2",
  single: "",
};

const titleClasses: Record<Category["size"], string> = {
  large: "text-[34px] sm:text-[40px]",
  wide: "text-[30px] sm:text-[32px]",
  tall: "text-[28px] sm:text-[30px]",
  single: "text-[28px]",
};

export function Celebrations() {
  return (
    <section id="celebrations" className="bg-ivory px-5 pb-20 sm:px-10 sm:pb-[104px]">
      <div className="mx-auto max-w-[1280px] border-t border-line pt-16 sm:pt-20">
        <SectionHeading
          eyebrow="Celebrations"
          title="What Are We Celebrating?"
          link={{ label: "View all celebrations", href: "/#celebrations" }}
        />
        <div className="grid grid-cols-1 gap-4 auto-rows-[260px] sm:grid-cols-2 sm:auto-rows-[220px] lg:grid-cols-4 lg:auto-rows-[200px]">
          {homeCategories.map((category, index) => (
            <Link
              key={category.name}
              // TODO: link to each category page (e.g. /celebrations/haldi) once built.
              href="/#celebrations"
              className={cn(
                "group relative overflow-hidden text-white",
                sizeClasses[category.size],
                // The last single card fills the row at tablet width.
                index === homeCategories.length - 1 && "sm:col-span-2 lg:col-span-1",
              )}
            >
              <PhotoSlot photo={category.photo} fill sizes="(min-width: 1024px) 50vw, 100vw" zoom />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(28,25,22,0.62),rgba(28,25,22,0)_58%)]" />
              <div className="absolute inset-x-5 bottom-5 sm:inset-x-6">
                <h3 className={cn("font-serif font-medium", titleClasses[category.size])}>{category.name}</h3>
                <p className="mt-1 text-[13px] leading-normal transition-all duration-300 lg:max-h-0 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-16 lg:group-hover:opacity-100 lg:group-focus-visible:max-h-16 lg:group-focus-visible:opacity-100">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
