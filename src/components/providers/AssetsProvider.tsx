"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ResolvedAssets } from "@/types";

/* The server checks which image files exist (lib/assets.ts) and hands the
 * result down through this context, so components never request a missing
 * file and never show a broken image icon. */

const AssetsContext = createContext<ResolvedAssets | null>(null);

export function AssetsProvider({ assets, children }: { assets: ResolvedAssets; children: ReactNode }) {
  return <AssetsContext.Provider value={assets}>{children}</AssetsContext.Provider>;
}

export function useAssets(): ResolvedAssets {
  const ctx = useContext(AssetsContext);
  if (!ctx) throw new Error("useAssets must be used inside <AssetsProvider>");
  return ctx;
}
