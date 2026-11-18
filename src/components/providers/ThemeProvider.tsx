"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { siteConfig } from "@/data/site";

/* A small, dependency-free theme provider.
 *
 *  • Persists the choice ("dark" | "light" | "system") in localStorage.
 *  • The first paint is already correct because layout.tsx injects an inline
 *    script that sets the <html> class BEFORE React hydrates (no flash).
 *  • Built on useSyncExternalStore so server and first client render agree and
 *    hydration never mismatches. */

export type Theme = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

const KEY = siteConfig.theme.storageKey;
const DEFAULT = siteConfig.theme.default as Theme;

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function readStored(): Theme {
  try {
    const v = window.localStorage.getItem(KEY);
    if (v === "dark" || v === "light" || v === "system") return v;
  } catch {
    /* storage can be blocked (private mode, iframes) */
  }
  return DEFAULT;
}

function subscribeTheme(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function subscribeSystem(cb: () => void) {
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

const systemSnapshot = (): ResolvedTheme => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function applyToDom(resolved: ResolvedTheme) {
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;
  root.dataset.theme = resolved;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, readStored, () => DEFAULT);
  const system = useSyncExternalStore(subscribeSystem, systemSnapshot, () => "dark" as ResolvedTheme);
  const resolvedTheme: ResolvedTheme = theme === "system" ? system : theme;

  // Keep <html> in sync (covers system-theme changes and cross-tab updates).
  useEffect(() => {
    applyToDom(resolvedTheme);
  }, [resolvedTheme]);

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    // Brief class that cross-fades colours (see globals.css).
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 550);
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
    emit();
    applyToDom(next === "system" ? systemSnapshot() : next);
  }, []);

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}

/** Inline script (as a string) that runs before first paint. */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(KEY)},t=localStorage.getItem(k);if(t!=="dark"&&t!=="light"&&t!=="system")t=${JSON.stringify(DEFAULT)};var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";r.dataset.theme=d?"dark":"light"}catch(e){document.documentElement.classList.add("dark")}document.documentElement.classList.add("is-loading")})();`;
