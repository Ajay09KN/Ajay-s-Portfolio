import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export const isDev = process.env.NODE_ENV !== "production";

/** Smooth-scroll to a section id, respecting reduced-motion, and keep the URL hash in sync. */
export function scrollToId(id: string): void {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  try {
    window.history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
  } catch {
    /* history can be restricted in sandboxed iframes */
  }
}

/** Two-letter-ish monogram fallback for skills without an explicit glyph. */
export function monogram(name: string): string {
  const parts = name.split(/[\s.+]+/).filter(Boolean);
  if (parts.length > 1) return parts.slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  return name.slice(0, 2);
}

export function externalLinkProps(href: string) {
  return href.startsWith("mailto:")
    ? {}
    : { target: "_blank" as const, rel: "noopener noreferrer" };
}
