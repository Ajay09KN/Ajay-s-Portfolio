"use client";

import { AnimatePresence, motion } from "motion/react";
import { Brain, Code2, Database, Layout, Server, Wrench, type LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { useAssets } from "@/components/providers/AssetsProvider";
import { AssetImage } from "@/components/ui/AssetImage";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { PanelReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sfx } from "@/components/ui/Sfx";
import { SpiderWeb } from "@/components/ui/SpiderWeb";
import { skillCategories } from "@/data/skills";
import { cn, monogram } from "@/lib/utils";
import type { SkillCategoryId } from "@/types";

const ICONS: Record<SkillCategoryId, LucideIcon> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  "ai-data": Brain,
};

type Filter = "all" | SkillCategoryId;

export function Skills() {
  const { slots } = useAssets();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(() => (filter === "all" ? skillCategories : skillCategories.filter((c) => c.id === filter)), [filter]);
  const total = skillCategories.reduce((n, c) => n + c.skills.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad relative overflow-hidden">
      <SpiderWeb className="-left-48 top-1/3 w-[40rem] opacity-[0.1]" spokes={14} rings={8} />
      <div className="section-wrap relative">
        <SectionHeading id="skills-title" chapter="CHAPTER 03 — SPIDER SENSE" title="MY SPIDER SENSE DETECTS TECHNOLOGY." highlight="DETECTS TECHNOLOGY." sfx="TINGLE!">
          {total} technologies across {skillCategories.length} categories — filter by category to focus the signal.
        </SectionHeading>

        <div className="grid items-start gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14">
          {/* Spider-Man artwork */}
          <PanelReveal from="left" className="mx-auto w-full max-w-md lg:sticky lg:top-28 lg:max-w-none">
            <ComicPanel accent="blue" label="SPIDER SENSE">
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                <AssetImage image={slots.skills} sizes="(min-width:1024px) 30vw, 90vw" className="absolute inset-0" position="50% 40%" />
                <div aria-hidden="true" className="halftone absolute inset-0 opacity-25 mix-blend-overlay" />
                {/* spider-sense rings */}
                <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[36%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 animate-sense rounded-full border-2 border-electric/70" />
                <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[36%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 animate-sense rounded-full border border-spider-red/70 [animation-delay:1.2s]" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-4 font-comic text-xl tracking-[0.1em] text-white sm:text-2xl">
                  Something&apos;s <span className="text-spider-red">tingling</span>…
                </p>
              </div>
            </ComicPanel>
            <Sfx className="absolute -right-3 -top-8 z-10 sm:-right-6" size={104} rotate={9}>
              ZAP!
            </Sfx>
          </PanelReveal>

          {/* Filters + categories */}
          <div>
            <Reveal>
              <div role="group" aria-label="Filter skills by category" className="-mx-1 flex flex-wrap gap-2">
                {([{ id: "all", label: "All" }, ...skillCategories.map((c) => ({ id: c.id, label: c.label }))] as { id: Filter; label: string }[]).map((f) => {
                  const on = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFilter(f.id)}
                      className={cn(
                        "relative min-h-10 rounded-[3px] border-2 px-4 font-display text-sm uppercase tracking-[0.12em] transition-all duration-200",
                        on ? "border-transparent text-white" : "border-line-soft bg-surface text-fg hover:-translate-y-0.5 hover:border-spider-red",
                      )}
                    >
                      {on ? (
                        <motion.span layoutId="skill-filter" aria-hidden="true" className="absolute inset-0 -z-0 rounded-[1px] bg-[linear-gradient(120deg,#E62429,#0878D1)]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                      ) : null}
                      <span className="relative">{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <motion.div layout className="mt-8 grid gap-6 xl:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visible.map((cat, ci) => {
                  const Icon = ICONS[cat.id];
                  return (
                    <motion.div
                      key={cat.id}
                      layout
                      initial={{ opacity: 0, scale: 0.94, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.4, delay: 0.04 * ci, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(filter !== "all" && "xl:col-span-2")}
                    >
                      <ComicPanel accent={cat.accent} className="group/cat relative h-full overflow-hidden p-5 sm:p-6">
                        <SpiderWeb className="-right-16 -top-16 w-56 opacity-[0.16] transition-opacity group-hover/cat:opacity-30" spokes={9} rings={5} animate={false} />
                        <div className="relative flex items-center gap-3.5">
                          <span className="grid h-12 w-12 shrink-0 place-items-center bg-ink text-white shadow-[3px_3px_0_var(--red)] transition-transform duration-500 group-hover/cat:-rotate-6 group-hover/cat:scale-110 dark:bg-surface-2">
                            <Icon className="h-6 w-6" aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="font-display text-2xl uppercase leading-none tracking-[0.1em]">{cat.label}</h3>
                            <p className="mt-1.5 font-comic text-sm tracking-[0.14em] text-red-text">{cat.caption}</p>
                          </div>
                          <span className="ml-auto font-mono text-xs text-muted">{String(cat.skills.length).padStart(2, "0")}</span>
                        </div>

                        <ul className="relative mt-5 grid grid-cols-[repeat(auto-fill,minmax(9.25rem,1fr))] gap-2.5">
                          {cat.skills.map((s, si) => (
                            <motion.li
                              key={s.name}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.05 * si + 0.1, duration: 0.35 }}
                              whileHover={{ y: -4, rotate: si % 2 ? 1.2 : -1.2 }}
                              className="group/skill relative flex min-h-[3.5rem] items-center gap-2.5 overflow-hidden border border-line-soft bg-bg-soft px-3 py-2 transition-colors hover:border-spider-red"
                            >
                              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-spider-red transition-all duration-300 group-hover/skill:w-full group-hover/skill:opacity-10" />
                              <span aria-hidden="true" className="relative grid h-8 min-w-8 place-items-center bg-fg px-1 font-mono text-[0.68rem] font-medium text-bg transition-transform duration-300 group-hover/skill:scale-110">
                                {s.glyph ?? monogram(s.name)}
                              </span>
                              <span className="relative min-w-0 break-words text-[0.95rem] font-semibold leading-tight">{s.name}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </ComicPanel>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
