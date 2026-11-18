"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useFinePointer } from "@/lib/hooks";

type Mode = "idle" | "link" | "text";

/** Desktop-only cursor accent: a red dot that tracks exactly plus a springy
 *  electric-blue ring that grows over interactive elements. The native cursor
 *  is left visible for accessibility. Not rendered on touch devices. */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.45 });
  const ry = useSpring(y, { stiffness: 420, damping: 34, mass: 0.45 });
  const [mode, setMode] = useState<Mode>("idle");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!fine) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (t?.closest?.("input, textarea, select")) setMode("text");
      else if (t?.closest?.("a, button, [role='button'], [role='radio'], summary, [data-cursor='hover']")) setMode("link");
      else setMode("idle");
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[300] -ml-[19px] -mt-[19px] h-[38px] w-[38px] rounded-full border-[1.5px] border-electric/90 mix-blend-normal"
        style={{ x: reduce ? x : rx, y: reduce ? y : ry }}
        animate={{
          scale: mode === "link" ? 1.6 : mode === "text" ? 0.45 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor: mode === "link" ? "rgba(0,168,255,0.14)" : "rgba(0,168,255,0)",
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[300] -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-spider-red shadow-[0_0_8px_rgba(230,36,41,0.9)]"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: mode === "link" ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}
