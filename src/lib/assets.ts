import fs from "node:fs";
import path from "node:path";
import { coverExtensions, imageSlots } from "@/data/images";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import type { ImageSlotKey, ResolvedAssets, ResolvedImage } from "@/types";

/* Server-only helpers (they touch the filesystem). Used by the root layout at
 * build time, so the client never requests a file that does not exist. */

const PUBLIC_DIR = path.join(process.cwd(), "public");

export function publicFileExists(publicPath: string): boolean {
  try {
    // Guard against path traversal; configuration is trusted but be safe.
    const full = path.join(PUBLIC_DIR, publicPath);
    if (!full.startsWith(PUBLIC_DIR)) return false;
    return fs.statSync(full).isFile();
  } catch {
    return false;
  }
}

export function resolveSlots(): Record<ImageSlotKey, ResolvedImage> {
  const out = {} as Record<ImageSlotKey, ResolvedImage>;
  (Object.keys(imageSlots) as ImageSlotKey[]).forEach((key) => {
    const slot = imageSlots[key];
    const idx = slot.candidates.findIndex((cand) => publicFileExists(cand.src));
    const hit = idx >= 0 ? slot.candidates[idx] : undefined;
    out[key] = {
      src: hit ? hit.src : null,
      alt: slot.alt,
      expected: slot.candidates[0].src,
      silhouette: hit?.silhouette,
      usedFallback: idx > 0,
    };
  });
  return out;
}

export function resolveProjectCovers(): Record<string, ResolvedImage> {
  const out: Record<string, ResolvedImage> = {};
  for (const project of projects) {
    const hit = coverExtensions.map((ext) => `${project.cover}${ext}`).find(publicFileExists);
    out[project.slug] = {
      src: hit ?? null,
      alt: `${project.title} cover artwork`,
      expected: `${project.cover}.jpg`,
    };
  }
  return out;
}

export function resolveAssets(): ResolvedAssets {
  const { dark, light } = siteConfig.logos;
  return {
    slots: resolveSlots(),
    projects: resolveProjectCovers(),
    logos: {
      dark: publicFileExists(dark) ? dark : null,
      light: publicFileExists(light) ? light : null,
    },
    resume: {
      available: publicFileExists(profile.resume.href),
      href: profile.resume.href,
    },
  };
}
