import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Comic sound-effect: lettering over a starburst. Decorative (aria-hidden). */
export function Sfx({ children, className, size = 130, rotate = -8 }: { children: ReactNode; className?: string; size?: number; rotate?: number }) {
  return (
    <span
      aria-hidden="true"
      className={cn("sfx-burst grid select-none place-items-center", className)}
      style={{ width: size, rotate: `${rotate}deg` }}
    >
      <span className="sfx-word -rotate-3 text-center leading-none" style={{ fontSize: size * 0.21 }}>
        {children}
      </span>
    </span>
  );
}
