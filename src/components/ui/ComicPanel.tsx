import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ComicPanelProps extends ComponentPropsWithoutRef<"div"> {
  as?: ElementType;
  accent?: "red" | "blue" | "none";
  /** Small ink label stuck to the top-left corner, e.g. "PANEL 01". */
  label?: string;
  halftone?: boolean;
  children?: ReactNode;
}

/** The core comic-book frame: thick ink border + offset shadow in light mode,
 *  glass surface with an accent edge in dark mode. */
export function ComicPanel({ as, accent = "none", label, halftone = false, className, children, ...rest }: ComicPanelProps) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag className={cn("comic-panel", className)} data-accent={accent === "none" ? undefined : accent} {...rest}>
      {halftone ? <span aria-hidden="true" className="halftone halftone-fade pointer-events-none absolute inset-0 opacity-70" /> : null}
      {label ? (
        <span className="absolute -top-3 left-4 z-10 bg-ink px-2.5 py-0.5 font-comic text-sm tracking-widest text-white shadow-[2px_2px_0_var(--red)] dark:bg-spider-red dark:shadow-[2px_2px_0_#050505]">
          {label}
        </span>
      ) : null}
      {children}
    </Tag>
  );
}
