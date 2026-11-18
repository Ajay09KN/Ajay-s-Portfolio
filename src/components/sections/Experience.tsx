"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpiderWeb } from "@/components/ui/SpiderWeb";
import { journey } from "@/data/journey";
import { cn } from "@/lib/utils";

export function Experience() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-pad relative overflow-hidden">
      <SpiderWeb className="-left-52 top-10 w-[40rem] opacity-[0.1]" spokes={12} rings={8} />
      <div className="section-wrap relative">
        <SectionHeading
          id="experience-title"
          chapter="CHAPTER 02 — THE JOURNEY"
          title="THE JOURNEY OF A FRIENDLY NEIGHBORHOOD DEVELOPER."
          highlight="FRIENDLY NEIGHBORHOOD DEVELOPER."
          sfx="WHOOSH!"
        >
          A learning journey, one chapter at a time — fundamentals to full-stack to AI.
        </SectionHeading>

        <ol ref={listRef} className="relative">
          {/* spine */}
          <span aria-hidden="true" className="absolute bottom-0 left-[1.15rem] top-0 w-[3px] bg-line-soft md:left-1/2 md:-translate-x-1/2" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : progress }}
            className="absolute bottom-0 left-[1.15rem] top-0 w-[3px] origin-top bg-[linear-gradient(180deg,#E62429,#0878D1,#00A8FF)] shadow-[0_0_14px_rgba(0,168,255,0.6)] md:left-1/2 md:-translate-x-1/2"
          />

          {journey.map((step, i) => {
            const left = i % 2 === 0;
            return (
              <li key={step.id} className="relative pb-10 pl-14 last:pb-0 md:grid md:grid-cols-2 md:gap-x-16 md:pb-14 md:pl-0">
                {/* node */}
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -35% 0px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className="absolute left-0 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border-[3px] border-ink bg-spider-red font-display text-sm text-white shadow-[0_0_0_4px_var(--bg),0_0_18px_rgba(230,36,41,0.6)] md:left-1/2 md:-translate-x-1/2"
                >
                  {i + 1}
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: reduce ? 0 : left ? -50 : 50, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(left ? "md:col-start-1 md:text-right" : "md:col-start-2")}
                >
                  <article className="comic-panel group relative p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6" data-accent={i % 2 ? "blue" : "red"}>
                    <span className={cn("absolute -top-3 left-4 bg-ink px-2.5 py-0.5 font-comic text-sm tracking-widest text-white shadow-[2px_2px_0_var(--red)] dark:bg-spider-red", left && "md:left-auto md:right-4")} aria-hidden="true">
                      PANEL {String(i + 1).padStart(2, "0")}
                    </span>
                    {step.period ? <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-text">{step.period}</p> : null}
                    <h3 className="mt-1 font-display text-[1.55rem] uppercase leading-tight tracking-[0.04em] sm:text-3xl">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
                    <ul className={cn("mt-4 flex flex-wrap gap-1.5", left && "md:justify-end")}>
                      {step.tags.map((t) => (
                        <li key={t} className="border border-line-soft bg-bg-soft px-2 py-1 font-mono text-[0.68rem] uppercase tracking-wider">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
