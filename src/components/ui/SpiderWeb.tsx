"use client";

import { motion } from "motion/react";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

function buildWeb(spokes: number, rings: number, r: number) {
  const c = r;
  const spokesD: string[] = [];
  const ringsD: string[] = [];
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    spokesD.push(`M${c} ${c}L${(c + r * Math.cos(a)).toFixed(1)} ${(c + r * Math.sin(a)).toFixed(1)}`);
  }
  for (let k = 1; k <= rings; k++) {
    const rr = (r * k) / rings;
    for (let i = 0; i < spokes; i++) {
      const a1 = (i / spokes) * Math.PI * 2;
      const a2 = ((i + 1) / spokes) * Math.PI * 2;
      const am = (a1 + a2) / 2;
      const sag = rr * 0.9; // silk sags toward the centre between spokes
      const p1 = [c + rr * Math.cos(a1), c + rr * Math.sin(a1)];
      const p2 = [c + rr * Math.cos(a2), c + rr * Math.sin(a2)];
      const cp = [c + sag * Math.cos(am), c + sag * Math.sin(am)];
      ringsD.push(`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}Q${cp[0].toFixed(1)} ${cp[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`);
    }
  }
  return { spokes: spokesD.join(""), rings: ringsD.join("") };
}

/** A decorative spider-web that "draws" itself when scrolled into view.
 *  Position it partly off-screen in a corner for the classic look. */
export function SpiderWeb({ className, spokes = 12, rings = 7, strokeWidth = 1.2, animate = true }: { className?: string; spokes?: number; rings?: number; strokeWidth?: number; animate?: boolean }) {
  const r = 300;
  const d = useMemo(() => buildWeb(spokes, rings, r), [spokes, rings]);
  const draw = (delay: number) =>
    animate
      ? {
          initial: { pathLength: 0, opacity: 0 },
          whileInView: { pathLength: 1, opacity: 1 },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 2.4, delay, ease: "easeInOut" as const },
        }
      : {};

  return (
    <svg
      viewBox={`0 0 ${r * 2} ${r * 2}`}
      aria-hidden="true"
      className={cn("pointer-events-none absolute text-fg", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    >
      <motion.path d={d.spokes} {...draw(0)} />
      <motion.path d={d.rings} {...draw(0.4)} />
    </svg>
  );
}
