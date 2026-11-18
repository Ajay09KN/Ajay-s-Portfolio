"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { cn, isDev } from "@/lib/utils";
import type { ResolvedImage } from "@/types";
import { SpiderEmblem } from "./SpiderEmblem";

/** Comic-styled stand-in shown when an art file is missing or fails to load.
 *  In development it tells you exactly which file to add. */
export function ImagePlaceholder({ image, className }: { image: ResolvedImage; className?: string }) {
  return (
    <div
      role="img"
      aria-label={image.alt}
      className={cn(
        "relative grid place-items-center overflow-hidden bg-[repeating-linear-gradient(135deg,var(--surface-2)_0_14px,var(--surface)_14px_28px)] text-center",
        className,
      )}
    >
      <span aria-hidden="true" className="halftone halftone-fade absolute inset-0 opacity-80" />
      <div className="relative z-10 flex max-w-[85%] flex-col items-center gap-2 p-4">
        {isDev ? <ImageIcon className="h-7 w-7 text-muted" aria-hidden="true" /> : <SpiderEmblem className="h-10 w-10 text-muted" />}
        {isDev ? (
          <>
            <p className="font-comic text-lg tracking-widest text-red-text">ART SLOT</p>
            <p className="break-all font-mono text-[0.7rem] leading-snug text-muted">public{image.expected}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}

interface AssetImageProps {
  image: ResolvedImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
  /** CSS object-position, e.g. "50% 20%". */
  position?: string;
}

/** next/image `fill` wrapper that never shows a broken image: it falls back to
 *  a placeholder if the file is absent (server-checked) or errors at runtime. */
export function AssetImage({ image, sizes, priority, className, imgClassName, style, position }: AssetImageProps) {
  const [failed, setFailed] = useState(false);

  if (!image.src || failed) return <ImagePlaceholder image={image} className={className} />;

  return (
    <div className={cn("relative overflow-hidden", className)} style={style}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        className={cn("object-cover", imgClassName)}
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
