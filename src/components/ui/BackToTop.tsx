"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/lib/hooks";
import { scrollToId } from "@/lib/utils";

/** Floating back-to-top button — appears after scrolling past the hero. */
export function BackToTop() {
  const show = useScrolled(720);
  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          type="button"
          key="btt"
          aria-label="Back to top"
          onClick={() => scrollToId("home")}
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-[linear-gradient(135deg,#E62429,#0878D1)] text-white shadow-[0_8px_28px_-6px_rgba(230,36,41,0.7)] sm:right-6"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
