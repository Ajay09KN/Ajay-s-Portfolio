"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Brain, GraduationCap, MapPin, Target } from "lucide-react";
import { useRef } from "react";
import { useAssets } from "@/components/providers/AssetsProvider";
import { AssetImage } from "@/components/ui/AssetImage";
import { ComicPanel } from "@/components/ui/ComicPanel";
import { PanelReveal, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpiderWeb } from "@/components/ui/SpiderWeb";
import { journey } from "@/data/journey";
import { profile } from "@/data/profile";

const PATH_IDS = ["fundamentals", "web", "fullstack", "ai-ml"] as const;
const path = PATH_IDS.map((id) => journey.find((j) => j.id === id)).filter((j): j is NonNullable<typeof j> => Boolean(j));

export function About() {
  const { slots } = useAssets();
  const reduce = useReducedMotion();
  const artRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: artRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  const cards = [
    { icon: GraduationCap, label: "Education", title: profile.education.degree, body: `${profile.education.university} · Expected graduation ${profile.education.graduation}`, accent: "red" as const },
    { icon: MapPin, label: "Location", title: profile.location, body: "Open to connecting from anywhere.", accent: "blue" as const },
    { icon: Brain, label: "Technical Interests", title: profile.interests.slice(0, 4).join(" · "), body: profile.interests.slice(4).join(" · "), accent: "blue" as const },
    { icon: Target, label: "Current Focus", title: profile.currentFocus.join(" · "), body: "Learning in public, one commit at a time.", accent: "red" as const },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="section-pad relative overflow-hidden bg-bg-soft">
      <div aria-hidden="true" className="halftone halftone-fade absolute inset-0 opacity-60" />
      <SpiderWeb className="-right-40 -top-40 w-[34rem] opacity-[0.12]" />

      <div className="section-wrap relative">
        <SectionHeading id="about-title" chapter="CHAPTER 01 — ORIGIN STORY" title="EVERY HERO HAS AN ORIGIN STORY." highlight="ORIGIN STORY." sfx="POW!" />

        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Left: a different Spider-Man image */}
          <PanelReveal from="left" className="lg:sticky lg:top-28">
            <div ref={artRef} className="relative mx-auto max-w-md lg:max-w-none">
              <ComicPanel accent="red" label="PANEL 01">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                  <motion.div style={{ y: imgY }} className="absolute -inset-y-[8%] inset-x-0">
                    <AssetImage image={slots.about} sizes="(min-width:1024px) 38vw, 90vw" className="absolute inset-0" position="50% 42%" />
                  </motion.div>
                  <div aria-hidden="true" className="halftone absolute inset-0 opacity-30 mix-blend-overlay" />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 p-4 font-comic text-xl tracking-[0.1em] text-white sm:text-2xl">
                    Responsibility. <span className="text-electric">Learning.</span> Determination.
                  </p>
                </div>
              </ComicPanel>
            </div>
          </PanelReveal>

          {/* Right: story + cards + path */}
          <div>
            <Reveal className="space-y-5 text-lg leading-relaxed sm:text-xl">
              {profile.about.map((p, i) => (
                <p key={i} className={i === 0 ? "text-fg" : "text-muted"}>
                  {p}
                </p>
              ))}
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {cards.map(({ icon: Icon, label, title, body, accent }, i) => (
                <Reveal key={label} delay={0.08 * i} y={22} className="h-full">
                  <ComicPanel as="li" accent={accent} className="group h-full p-5 transition-transform duration-300 hover:-translate-y-1 hover:-rotate-[0.6deg]">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center bg-ink text-white transition-colors group-hover:bg-spider-red dark:bg-surface-2">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg uppercase tracking-[0.12em]">{label}</h3>
                    </div>
                    <p className="mt-4 font-semibold leading-snug">{title}</p>
                    {body ? <p className="mt-1.5 text-[0.95rem] text-muted">{body}</p> : null}
                  </ComicPanel>
                </Reveal>
              ))}
            </ul>

            {/* Compact learning timeline */}
            <Reveal className="mt-12">
              <h3 className="font-display text-xl uppercase tracking-[0.14em]">
                Learning <span className="text-gradient">journey</span>
              </h3>
              <ol className="relative mt-6 grid gap-6 sm:grid-cols-4 sm:gap-3">
                <span aria-hidden="true" className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-0.5 bg-[repeating-linear-gradient(180deg,var(--red)_0_6px,transparent_6px_12px)] sm:left-3 sm:right-3 sm:top-[11px] sm:h-0.5 sm:w-auto sm:bg-[repeating-linear-gradient(90deg,var(--red)_0_6px,transparent_6px_12px)]" />
                {path.map((step, i) => (
                  <motion.li
                    key={step.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.12 * i, duration: 0.5 }}
                    className="relative pl-9 sm:pl-0 sm:pt-9"
                  >
                    <span aria-hidden="true" className="absolute left-0 top-0.5 grid h-6 w-6 place-items-center rounded-full border-[3px] border-ink bg-spider-red font-mono text-[0.6rem] text-white sm:top-0">
                      {i + 1}
                    </span>
                    <p className="font-display text-base uppercase leading-tight tracking-[0.08em]">{step.title}</p>
                  </motion.li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
