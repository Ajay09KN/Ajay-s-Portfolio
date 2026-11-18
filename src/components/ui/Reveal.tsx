"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useAppReady } from "@/components/providers/ReadyContext";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  /** "view" plays on scroll-in; "ready" plays when the preloader finishes (hero). */
  mode?: "view" | "ready";
  amount?: number;
}

/** Fade + slide in. */
export function Reveal({ children, className, delay = 0, y = 28, x = 0, mode = "view", amount = 0.2 }: RevealProps) {
  const ready = useAppReady();
  const hidden = { opacity: 0, y, x };
  const shown = { opacity: 1, y: 0, x: 0 };
  const transition = { duration: 0.75, delay, ease: EASE };

  if (mode === "ready") {
    return (
      <motion.div className={cn("reveal-el", className)} initial={hidden} animate={ready ? shown : hidden} transition={transition}>
        {children}
      </motion.div>
    );
  }
  return (
    <motion.div
      className={cn("reveal-el", className)}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, amount }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}

/** Comic-panel "wipe" reveal. The observed element is a plain wrapper; only the inner
 *  layer is clipped. (Observing the clipped element itself would never fire: at the
 *  start inset it has zero visible area.) The clip box is oversized (negative inset)
 *  so offset shadows and sound-effect bursts are never cut off once revealed. */
export function PanelReveal({ children, className, delay = 0, from = "left" }: { children: ReactNode; className?: string; delay?: number; from?: "left" | "right" | "bottom" }) {
  const E = "-64px";
  const start =
    from === "left" ? `inset(${E} 100% ${E} ${E})` : from === "right" ? `inset(${E} ${E} ${E} 100%)` : `inset(100% ${E} ${E} ${E})`;
  const end = `inset(${E} ${E} ${E} ${E})`;
  return (
    <motion.div className={cn("reveal-el", className)} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="relative h-full"
        variants={{
          hidden: { clipPath: start, opacity: 0.2 },
          shown: { clipPath: end, opacity: 1, transition: { duration: 0.85, delay, ease: EASE } },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
