"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type Theme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

/** `icon`: one round button that flips dark ⇄ light (navbar).
 *  `segmented`: Dark / System / Light radio group (mobile menu). */
export function ThemeToggle({ variant = "icon", className }: { variant?: "icon" | "segmented"; className?: string }) {
  const { theme, resolvedTheme, setTheme } = useTheme();

  if (variant === "segmented") {
    const options: { value: Theme; label: string; icon: typeof Sun }[] = [
      { value: "dark", label: "Dark", icon: Moon },
      { value: "system", label: "System", icon: Monitor },
      { value: "light", label: "Light", icon: Sun },
    ];
    return (
      <div role="radiogroup" aria-label="Colour theme" className={cn("grid grid-cols-3 gap-1 rounded-md border border-line-soft bg-surface-2 p-1", className)}>
        {options.map(({ value, label, icon: Icon }) => {
          const selected = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setTheme(value)}
              className={cn(
                "flex h-11 items-center justify-center gap-2 rounded-[4px] font-display text-sm uppercase tracking-wider transition-colors",
                selected ? "bg-spider-red text-white" : "text-muted hover:text-fg",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
    );
  }

  const next = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={cn(
        "relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line-soft bg-surface-2/70 text-fg transition-[transform,border-color,box-shadow] duration-300 hover:scale-110 hover:border-electric hover:shadow-[0_0_18px_-2px_rgba(0,168,255,0.7)] active:scale-95",
        className,
      )}
    >
      {/* Both icons are in the DOM; CSS shows the right one before JS runs. */}
      <Sun className="hidden h-[1.15rem] w-[1.15rem] text-[#ffd36a] dark:block" aria-hidden="true" />
      <Moon className="block h-[1.15rem] w-[1.15rem] text-spider-blue dark:hidden" aria-hidden="true" />
    </button>
  );
}
