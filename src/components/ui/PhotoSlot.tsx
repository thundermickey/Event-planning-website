import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/content";

type PhotoSlotProps = {
  photo: Photo;
  /** Classes for the outer box. The box must have a size (height, aspect ratio or absolute inset). */
  className?: string;
  /** `sizes` hint for next/image once a real photo is set. */
  sizes?: string;
  /** Load eagerly (use for the hero only). */
  priority?: boolean;
  /** Where the placeholder label sits. */
  labelPosition?: "top-left" | "top-right" | "bottom-left";
  /** Placeholder label colour for dark tints. */
  darkTint?: boolean;
  /** Adds the gentle hover zoom when inside a `group` element. */
  zoom?: boolean;
  /** Fill the nearest positioned parent (absolute inset-0). */
  fill?: boolean;
  /** Inline size, e.g. a fixed height for masonry items. */
  style?: CSSProperties;
};

/**
 * Shows a real photo when `photo.image` is set, otherwise a tinted
 * placeholder with a short label so it is obvious which photo goes where.
 */
export function PhotoSlot({
  photo,
  className,
  sizes = "100vw",
  priority,
  labelPosition = "top-left",
  darkTint,
  zoom,
  fill,
  style,
}: PhotoSlotProps) {
  const box = cn(fill ? "absolute inset-0" : "relative", "overflow-hidden", className);
  const zoomClass = zoom && "transition-transform duration-500 ease-out group-hover:scale-[1.04]";

  if (photo.image) {
    return (
      <div className={box} style={style}>
        <Image
          src={photo.image}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", zoomClass)}
        />
      </div>
    );
  }

  const position = {
    "top-left": "left-4 top-4",
    "top-right": "right-6 top-28 text-right",
    "bottom-left": "left-4 bottom-4",
  }[labelPosition];

  return (
    <div className={box} style={style}>
      <div
        role="img"
        aria-label={`Photo placeholder: ${photo.alt}`}
        className={cn("absolute inset-0", zoomClass)}
        style={{ backgroundColor: photo.tint }}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute text-xs",
          position,
          darkTint ? "text-[#CFC4B6]" : "text-ink-muted",
        )}
      >
        {photo.alt} — photo
      </span>
    </div>
  );
}
