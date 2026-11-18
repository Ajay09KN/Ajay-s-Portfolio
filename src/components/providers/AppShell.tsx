"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Particles } from "@/components/ui/Particles";
import { ReadyContext } from "@/components/providers/ReadyContext";
import { siteConfig } from "@/data/site";
import { scrollToId } from "@/lib/utils";

/** Owns the one-time preloader. The preloader mounts once per full page load —
 *  navigating between sections or opening modals never brings it back. */
export function AppShell({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const handleComplete = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (!ready) return;
    // Release the scroll lock set by the inline script, then land where the URL says.
    document.documentElement.classList.remove("is-loading");
    const hash = window.location.hash.slice(1);
    if (hash) requestAnimationFrame(() => scrollToId(hash));
    else window.scrollTo(0, 0);
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <AnimatePresence>{!ready ? <LoadingScreen key="preloader" onComplete={handleComplete} /> : null}</AnimatePresence>

        {/* Opacity only here — transforms on this wrapper would break `position: fixed` children. */}
        <motion.div
          id="app-shell"
          className="hide-until-ready relative"
          inert={!ready}
          initial={false}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: siteConfig.loader.exitMs / 1000, ease: [0.22, 1, 0.36, 1] }}
        >
          <Particles />
          {children}
        </motion.div>

        <CustomCursor />
      </ReadyContext.Provider>
    </MotionConfig>
  );
}
