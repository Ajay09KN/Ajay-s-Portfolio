"use client";

import { useEffect } from "react";

/** Route-level error boundary: a branded, honest fallback instead of a white screen. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[ajayverse] render error:", error);
  }, [error]);

  return (
    <main id="main" className="grid min-h-dvh place-items-center px-6 text-center">
      <div className="max-w-lg">
        <p className="font-comic text-3xl tracking-widest text-red-text">WHOOSH — SOMETHING SLIPPED!</p>
        <h1 className="mt-3 font-display text-5xl uppercase leading-none">The web snapped</h1>
        <p className="mt-4 text-muted">Something went wrong while loading this page. Try again — it usually fixes itself.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex h-12 items-center rounded-[3px] bg-spider-red px-8 font-display uppercase tracking-[0.09em] text-white shadow-[4px_4px_0_var(--ink)] transition-transform hover:scale-105"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
