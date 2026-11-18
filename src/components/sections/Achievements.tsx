"use client";

import { Award, Code2, ExternalLink, Flag, Lock, Rocket, Trophy, type LucideIcon } from "lucide-react";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sfx } from "@/components/ui/Sfx";
import { achievementCategories, achievements } from "@/data/journey";
import { externalLinkProps, isDev } from "@/lib/utils";
import type { AchievementCategory } from "@/types";

const ICONS: Record<AchievementCategory, LucideIcon> = {
  certification: Award,
  technical: Rocket,
  coding: Code2,
  learning: Trophy,
  competition: Flag,
};

export function Achievements() {
  const hasData = achievements.length > 0;

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="section-pad relative overflow-hidden bg-bg-soft">
      <div aria-hidden="true" className="halftone halftone-fade absolute inset-0 opacity-50" />
      <div className="section-wrap relative">
        <SectionHeading id="achievements-title" chapter="CHAPTER 05 — MISSION LOG" title="EVERY MISSION LEAVES A MARK." highlight="LEAVES A MARK." sfx="POW!">
          Certifications, milestones and competitions — the badges collected along the way.
        </SectionHeading>

        {hasData ? (
          <div className="space-y-12">
            {achievementCategories.map((cat) => {
              const items = achievements.filter((a) => a.category === cat.id);
              if (!items.length) return null;
              const Icon = ICONS[cat.id];
              return (
                <div key={cat.id}>
                  <h3 className="mb-5 flex items-center gap-3 font-display text-2xl uppercase tracking-[0.12em]">
                    <Icon className="h-6 w-6 text-red-text" aria-hidden="true" /> {cat.label}
                  </h3>
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((a, i) => (
                      <Reveal key={a.id} delay={0.07 * i} className="h-full">
                        <ComicPanel as="li" accent={i % 2 ? "blue" : "red"} className="h-full p-5">
                          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{[a.issuer, a.date].filter(Boolean).join(" · ")}</p>
                          <h4 className="mt-2 font-display text-xl uppercase leading-tight tracking-[0.04em]">{a.title}</h4>
                          {a.description ? <p className="mt-2 text-muted">{a.description}</p> : null}
                          {a.link ? (
                            <a href={a.link} {...externalLinkProps(a.link)} className="mt-4 inline-flex items-center gap-1.5 font-display text-sm uppercase tracking-[0.12em] text-red-text hover:underline">
                              View <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            </a>
                          ) : null}
                        </ComicPanel>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ) : (
          /* Honest empty state: nothing is invented. */
          <Reveal>
            <ComicPanel accent="red" halftone className="overflow-hidden p-6 sm:p-10">
              <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <p className="font-comic text-3xl tracking-[0.08em] text-red-text sm:text-4xl">MISSION LOG: EMPTY</p>
                  <h3 className="mt-2 font-display text-3xl uppercase leading-tight tracking-[0.03em] sm:text-4xl">The first badge is still being earned.</h3>
                  <p className="mt-4 max-w-md text-lg text-muted">New certifications, milestones and competitions will appear here as the journey continues. Check back soon.</p>
                  {isDev ? (
                    <p className="mt-5 border-l-4 border-electric bg-electric/10 p-3 font-mono text-xs leading-relaxed text-muted">
                      DEV NOTE — add real entries to <strong>achievements</strong> in <code>src/data/journey.ts</code>. This section fills itself in; nothing is shown until you add it.
                    </p>
                  ) : null}
                </div>

                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Upcoming badge slots">
                  {achievementCategories.map((c, i) => {
                    const Icon = ICONS[c.id];
                    return (
                      <li
                        key={c.id}
                        className="group relative grid min-h-[8.5rem] place-items-center border-2 border-dashed border-line-soft bg-surface/60 p-3 text-center transition-colors hover:border-spider-red"
                      >
                        <Icon className="h-7 w-7 text-muted transition-colors group-hover:text-red-text" aria-hidden="true" />
                        <span className="font-display text-sm uppercase leading-tight tracking-[0.1em]">{c.label}</span>
                        <Lock className="absolute right-2 top-2 h-3.5 w-3.5 text-muted" aria-hidden="true" />
                        <span className="absolute bottom-1.5 right-2 font-mono text-[0.6rem] text-muted">0{i + 1}</span>
                      </li>
                    );
                  })}
                  <li aria-hidden="true" className="hidden place-items-center sm:grid">
                    <Sfx size={104} rotate={8}>
                      SOON!
                    </Sfx>
                  </li>
                </ul>
              </div>
            </ComicPanel>
          </Reveal>
        )}
      </div>
    </section>
  );
}
