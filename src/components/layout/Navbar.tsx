"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navigation, sectionIds } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { useActiveSection, useScrolled, useScrollLock } from "@/lib/hooks";
import { cn, scrollToId } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useActiveSection(sectionIds);
  const headerRef = useRef<HTMLElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useScrollLock(open);

  // Escape closes the menu; a pointer press anywhere outside the header closes it too.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        (headerRef.current?.querySelector("[aria-controls='mobile-menu']") as HTMLElement | null)?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    // If the viewport grows past the mobile breakpoint, drop the open state.
    const mql = window.matchMedia("(min-width: 1024px)");
    const onMql = () => mql.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    mql.addEventListener("change", onMql);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      mql.removeEventListener("change", onMql);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="scrim"
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        ) : null}
      </AnimatePresence>

      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300",
          solid ? "glass border-line-soft shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)]" : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              close();
              scrollToId("home");
            }}
            className="group flex items-center gap-2.5"
            aria-label="AJAYVERSE — back to top"
          >
            <Logo size={38} priority className="transition-transform duration-500 group-hover:rotate-[14deg] group-hover:scale-110" />
            <span className="font-display text-[1.35rem] uppercase leading-none tracking-[0.2em]">
              AJAY<span className="text-gradient">VERSE</span>
            </span>
          </a>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToId(item.id);
                      }}
                      className={cn(
                        "relative block px-3.5 py-2 font-display text-[0.95rem] uppercase tracking-[0.12em] transition-colors",
                        isActive ? "text-white" : "text-fg/80 hover:text-fg",
                      )}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active"
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-[3px] bg-[linear-gradient(120deg,#E62429,#0878D1)] shadow-[0_0_18px_-4px_rgba(230,36,41,0.7)]"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        />
                      ) : null}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Button href="#contact" size="sm" className="hidden sm:inline-flex">
              Let&apos;s Talk
            </Button>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-md border border-line-soft bg-surface-2/70 text-fg lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>{open ? <MobileMenu key="menu" active={active} onNavigate={close} /> : null}</AnimatePresence>
      </header>
      <span className="sr-only">{siteConfig.name} navigation</span>
    </>
  );
}
