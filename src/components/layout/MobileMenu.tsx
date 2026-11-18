"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navigation } from "@/data/navigation";
import { cn, scrollToId } from "@/lib/utils";

interface MobileMenuProps {
  active: string;
  onNavigate: () => void;
}

/** Slide-down panel. Open/close, Escape, outside-click and scroll lock are owned by <Navbar>. */
export function MobileMenu({ active, onNavigate }: MobileMenuProps) {
  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-label="Site navigation"
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="glass absolute inset-x-3 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-md p-4 shadow-2xl lg:hidden"
    >
      <nav aria-label="Mobile">
        <ul className="flex flex-col">
          {navigation.map((item, i) => (
            <motion.li key={item.id} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05, duration: 0.3 }}>
              <a
                href={item.href}
                aria-current={active === item.id ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate();
                  requestAnimationFrame(() => scrollToId(item.id));
                }}
                className={cn(
                  "flex min-h-12 items-center gap-3 border-b border-line-soft px-2 font-display text-xl uppercase tracking-[0.1em] transition-colors",
                  active === item.id ? "text-red-text" : "text-fg hover:text-red-text",
                )}
              >
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                {item.label}
                {active === item.id ? <span aria-hidden="true" className="ml-auto h-2 w-2 rounded-full bg-spider-red shadow-[0_0_10px_#E62429]" /> : null}
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      <div className="mt-4 space-y-3">
        <ThemeToggle variant="segmented" />
        <Button href="#contact" onNavigate={onNavigate} size="lg" className="w-full">
          Let&apos;s Talk
        </Button>
      </div>
    </motion.div>
  );
}
