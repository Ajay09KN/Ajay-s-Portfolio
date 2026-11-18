import { cn } from "@/lib/utils";

/** Original SVG spider emblem — the graceful fallback whenever a logo file is
 *  missing, and the source for the favicon. Uses currentColor. */
export function SpiderEmblem({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("h-full w-full", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* abdomen + head */}
      <path d="M50 44 C43 52 43 68 50 84 C57 68 57 52 50 44Z" fill="currentColor" stroke="none" />
      <path d="M50 30 L44.5 41 H55.5Z" fill="currentColor" stroke="none" />
      {/* left legs */}
      <path d="M46 40 Q34 32 29 10" />
      <path d="M45 47 Q28 42 12 33" />
      <path d="M45 56 Q28 58 11 70" />
      <path d="M46 64 Q36 76 32 94" />
      {/* right legs */}
      <path d="M54 40 Q66 32 71 10" />
      <path d="M55 47 Q72 42 88 33" />
      <path d="M55 56 Q72 58 89 70" />
      <path d="M54 64 Q64 76 68 94" />
    </svg>
  );
}
