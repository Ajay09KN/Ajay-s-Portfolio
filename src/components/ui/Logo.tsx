"use client";

import Image from "next/image";
import { useState } from "react";
import { useAssets } from "@/components/providers/AssetsProvider";
import { cn } from "@/lib/utils";
import { SpiderEmblem } from "./SpiderEmblem";

/** Theme-aware logo.
 *
 *  Both variants are rendered and CSS (`dark:` variant) shows exactly one, so
 *  the correct emblem is visible from the very first paint — it can never flash
 *  or show the wrong one. If a file is missing or fails, the SVG emblem is used. */
export function Logo({ size = 40, className, priority = false }: { size?: number; className?: string; priority?: boolean }) {
  const { logos } = useAssets();
  const [failed, setFailed] = useState({ dark: false, light: false });

  const variant = (kind: "dark" | "light") => {
    const src = logos[kind];
    if (!src || failed[kind]) {
      return <SpiderEmblem className={kind === "dark" ? "text-white" : "text-ink"} />;
    }
    return (
      <Image
        src={src}
        alt=""
        width={size * 2}
        height={size * 2}
        sizes={`${size}px`}
        priority={priority}
        onError={() => setFailed((f) => ({ ...f, [kind]: true }))}
        className="h-full w-full object-contain"
      />
    );
  };

  return (
    <span className={cn("relative inline-block shrink-0", className)} style={{ width: size, height: size }} aria-hidden="true">
      {/* Dark mode: white emblem with a soft electric-blue light */}
      <span className="absolute inset-0 hidden drop-shadow-[0_0_7px_rgba(0,168,255,0.65)] dark:block">{variant("dark")}</span>
      {/* Light mode: black emblem with a comic red offset */}
      <span className="absolute inset-0 block drop-shadow-[1.5px_1.5px_0_#E62429] dark:hidden">{variant("light")}</span>
    </span>
  );
}
