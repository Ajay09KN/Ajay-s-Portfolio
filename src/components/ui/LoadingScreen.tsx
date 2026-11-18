"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAssets } from "@/components/providers/AssetsProvider";
import { SpiderEmblem } from "@/components/ui/SpiderEmblem";
import { siteConfig } from "@/data/site";

/** Gentle ease: mostly linear with soft start/end so the run feels natural. */
const ease = (t: number) => 0.5 * t + 0.5 * (0.5 - Math.cos(Math.PI * t) / 2);

/** Corner brackets — a nod to console UI frames. */
function Corner({ className }: { className: string }) {
  return <span aria-hidden="true" className={`absolute h-6 w-6 border-white/45 motion-reduce:hidden sm:h-9 sm:w-9 ${className}`} />;
}

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const { slots, logos } = useAssets();
  const bg = slots.loadingBg;

  const [bgFailed, setBgFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [percent, setPercent] = useState(0);
  const fillRef = useRef<HTMLDivElement>(null);

  // One rAF loop drives BOTH the bar and the number from the same value `p`,
  // so they can never disagree. It is purely time-based: it never waits on any
  // image or network request, so the loader cannot hang.
  useEffect(() => {
    const { durationMs, holdMs } = siteConfig.loader;
    const start = performance.now();
    let raf = 0;
    let hold: ReturnType<typeof setTimeout> | undefined;
    let last = -1;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const p = ease(t);
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${p})`;
      const pct = t >= 1 ? 100 : Math.min(99, Math.floor(p * 100));
      if (pct !== last) {
        last = pct;
        setPercent(pct);
      }
      if (t < 1) raf = requestAnimationFrame(tick);
      else hold = setTimeout(onComplete, holdMs); // show 100% briefly, then reveal
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (hold) clearTimeout(hold);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="preloader"
      role="status"
      aria-label={`Loading AJAYVERSE ${percent}%`}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ink text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.07, filter: "blur(6px)" }}
      transition={{ duration: siteConfig.loader.exitMs / 1000, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* ── Backdrop: the supplied Spider-Man art, with a polished fallback ── */}
      {bg.src && !bgFailed ? (
        <Image
          src={bg.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          onError={() => setBgFailed(true)}
          ref={(el) => {
            // Catch an image that already failed before React attached onError.
            if (el && el.complete && el.naturalWidth === 0) setBgFailed(true);
          }}
        />
      ) : (
        <div className="loader-fallback absolute inset-0" />
      )}

      {/* Readability overlays: top/bottom darkening + a soft centre vignette behind the % */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.78)_0%,rgba(5,5,5,0.3)_38%,rgba(5,5,5,0.42)_62%,rgba(5,5,5,0.92)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.62)_0%,rgba(5,5,5,0.25)_42%,transparent_70%)]" />
      <div aria-hidden="true" className="halftone absolute inset-0 opacity-30" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-electric/10 to-transparent motion-reduce:hidden" />

      <Corner className="left-4 top-4 border-l-2 border-t-2 sm:left-8 sm:top-8" />
      <Corner className="right-4 top-4 border-r-2 border-t-2 sm:right-8 sm:top-8" />
      <Corner className="bottom-4 left-4 border-b-2 border-l-2 sm:bottom-8 sm:left-8" />
      <Corner className="bottom-4 right-4 border-b-2 border-r-2 sm:bottom-8 sm:right-8" />

      {/* ── Branding (top) ── */}
      <div className="absolute inset-x-0 top-0 flex flex-col items-center gap-2 px-6 pt-[max(2.25rem,env(safe-area-inset-top))] sm:pt-12">
        <span className="relative block h-10 w-10 drop-shadow-[0_0_10px_rgba(0,168,255,0.7)] sm:h-12 sm:w-12" aria-hidden="true">
          {logos.dark && !logoFailed ? (
            <Image src={logos.dark} alt="" fill sizes="48px" className="object-contain" onError={() => setLogoFailed(true)} />
          ) : (
            <SpiderEmblem className="text-white" />
          )}
        </span>
        <span className="font-display text-[clamp(1.35rem,4vw,2rem)] uppercase leading-none tracking-[0.32em]">
          AJAY<span className="text-gradient">VERSE</span>
        </span>
      </div>

      {/* ── EXACT CENTRE: percentage + progress bar (kept together, never moved) ── */}
      <div className="relative z-10 w-[min(88vw,34rem)] text-center">
        <div
          className="font-display text-[clamp(5rem,21vw,10.5rem)] leading-none tabular-nums"
          style={{ textShadow: "0 0 42px rgba(230,36,41,0.5), 0 4px 0 rgba(0,0,0,0.55)" }}
        >
          <span aria-hidden="true">{percent}</span>
          <span aria-hidden="true" className="ml-1 align-top text-[0.38em] text-electric">
            %
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Loading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="relative mt-5 h-[14px] w-full overflow-hidden rounded-[2px] border border-white/30 bg-black/55 shadow-[0_0_30px_-8px_rgba(0,168,255,0.5)] backdrop-blur-sm sm:h-4"
        >
          <div
            ref={fillRef}
            className="absolute inset-0 origin-left [transform:scaleX(0)] bg-[linear-gradient(90deg,#E62429_0%,#0878D1_62%,#00A8FF_100%)] shadow-[0_0_20px_rgba(0,168,255,0.65)] will-change-transform"
          >
            {/* leading-edge spark */}
            <span className="absolute inset-y-0 right-0 w-10 bg-gradient-to-r from-transparent to-white/70" />
          </div>
        </div>
      </div>

      {/* ── Supporting messages (bottom, visually secondary) ── */}
      <div className="absolute inset-x-0 bottom-0 px-6 pb-[max(2.25rem,env(safe-area-inset-bottom))] text-center sm:pb-12">
        <p className="font-display text-[clamp(0.95rem,2.6vw,1.45rem)] uppercase tracking-[0.2em] text-white">PREPARING YOUR UNIVERSE...</p>
        <p className="mt-1.5 font-mono text-[clamp(0.62rem,1.7vw,0.8rem)] uppercase tracking-[0.28em] text-electric">POWERING UP THE SPIDER SYSTEM</p>
        <p className="mx-auto mt-4 max-w-[28rem] font-comic text-[clamp(0.8rem,2vw,1rem)] tracking-[0.1em] text-white/65">WITH GREAT CODE COMES GREAT RESPONSIBILITY.</p>
      </div>
    </motion.div>
  );
}
