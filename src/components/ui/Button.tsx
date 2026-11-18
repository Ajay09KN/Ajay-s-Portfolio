"use client";

import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";
import { cn, externalLinkProps, scrollToId } from "@/lib/utils";

type Variant = "gradient" | "outline" | "solid" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  gradient:
    "text-white border border-white/20 bg-[linear-gradient(120deg,#E62429,#0878D1,#050505)] bg-[length:220%_100%] bg-left shadow-[0_0_26px_-6px_rgba(230,36,41,0.75)] hover:bg-right hover:shadow-[0_0_36px_-4px_rgba(0,168,255,0.8)]",
  outline:
    "border-2 border-fg text-fg bg-transparent hover:bg-fg hover:text-bg dark:border-white/40 dark:hover:border-white",
  solid: "bg-spider-red text-white border border-black/20 hover:bg-[#ff2d33] shadow-[4px_4px_0_var(--ink)]",
  ghost: "text-fg hover:bg-fg/10",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-[0.95rem]",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-lg",
};

interface ButtonProps extends Omit<ComponentPropsWithoutRef<"button">, "color"> {
  variant?: Variant;
  size?: Size;
  /** "#section" scrolls smoothly; "https://…" opens a new tab; otherwise renders a <button>. */
  href?: string;
  /** Called after an in-page link is activated (e.g. to close the mobile menu). */
  onNavigate?: () => void;
  download?: boolean | string;
  icon?: ReactNode;
}

export function Button({
  variant = "gradient",
  size = "md",
  href,
  onNavigate,
  download,
  icon,
  className,
  children,
  onClick,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = cn(
    "group/btn relative inline-flex select-none items-center justify-center gap-2 rounded-[3px] font-display uppercase tracking-[0.09em] leading-none",
    "transition-[transform,box-shadow,background-position,background-color,color,border-color] duration-300 ease-out",
    "hover:scale-[1.04] active:scale-[0.97] focus-visible:scale-[1.02]",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {icon ? <span className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:rotate-[-6deg]">{icon}</span> : null}
      <span>{children}</span>
    </>
  );

  if (href) {
    const isHash = href.startsWith("#");
    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
      if (isHash) {
        e.preventDefault();
        onNavigate?.();
        // Let the menu close (and scroll lock release) before scrolling.
        requestAnimationFrame(() => scrollToId(href.slice(1)));
      }
    };
    return (
      <a
        href={href}
        className={classes}
        onClick={handleClick}
        download={download}
        aria-label={rest["aria-label"]}
        {...(isHash ? {} : externalLinkProps(href))}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={cn(classes, "disabled:pointer-events-none disabled:opacity-60")} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
