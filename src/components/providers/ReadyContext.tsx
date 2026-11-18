"use client";

import { createContext, useContext } from "react";

/** True once the preloader has finished and the portfolio is revealed.
 *  Hero animations wait for this so the visitor actually sees them play. */
export const ReadyContext = createContext(false);

export function useAppReady(): boolean {
  return useContext(ReadyContext);
}
