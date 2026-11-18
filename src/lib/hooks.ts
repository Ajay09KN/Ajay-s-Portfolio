"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** SSR-safe media query hook (no setState-in-effect; uses useSyncExternalStore). */
export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** True when the device has a precise hover-capable pointer (desktop/laptop). */
export function useFinePointer(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

/** Tracks which section id is under the reading line while scrolling. */
export function useActiveSection(ids: readonly string[], initial = ids[0]): string {
  const [active, setActive] = useState(initial);
  const visible = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.current.set(entry.target.id, entry.intersectionRatio);
          else visible.current.delete(entry.target.id);
        }
        // Prefer the visible section that appears first in page order.
        const current = ids.find((id) => visible.current.has(id));
        if (current) setActive(current);
      },
      // A thin band around 40% down the viewport acts as the "reading line".
      { rootMargin: "-38% 0px -58% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/** True once the user has scrolled past `threshold` px. */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

/** Locks page scroll while `locked` (restores the previous value on cleanup). */
export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [locked]);
}
