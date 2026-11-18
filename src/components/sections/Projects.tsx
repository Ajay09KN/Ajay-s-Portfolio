"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpiderWeb } from "@/components/ui/SpiderWeb";
import { projects } from "@/data/projects";
import { useAssets } from "@/components/providers/AssetsProvider";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Projects() {
  const { slots } = useAssets();
  const trackRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-project-card]"));
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (d < bestDist) {
        best = i;
        bestDist = d;
      }
    });
    setCurrent(best);
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const scrollByCard = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>("[data-project-card]");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, []);

  const scrollToIndex = (i: number) => {
    const el = trackRef.current;
    const card = el?.querySelectorAll<HTMLElement>("[data-project-card]")[i];
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByCard(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByCard(-1);
    }
  };

  const open = useCallback((slug: string, trigger: HTMLElement) => {
    openerRef.current = trigger;
    setActiveSlug(slug);
  }, []);
  
  const close = useCallback(() => {
    setActiveSlug(null);
    // Return focus to the card button that opened the dialog.
    requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad relative overflow-hidden bg-bg-soft">
      {/* DARK: neon city backdrop */}
      {slots.cityDark.src ? (
        <div aria-hidden="true" className="absolute inset-0 hidden dark:block">
          <Image src={slots.cityDark.src} alt="" fill sizes="100vw" className="object-cover opacity-[0.22]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--bg-soft)_0%,transparent_22%,transparent_78%,var(--bg)_100%)]" />
        </div>
      ) : null}

      {/* LIGHT: New York City daylight backdrop */}
      {slots.cityDay.src ? (
        <div aria-hidden="true" className="absolute inset-0 dark:hidden">
          <Image
            src={slots.cityDay.src}
            alt=""  
            fill
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />

          {/* Keep project content readable */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(248,250,252,0.75)_0%,rgba(248,250,252,0.35)_30%,rgba(248,250,252,0.55)_75%,rgba(248,250,252,0.95)_100%)]" />

          {/* Subtle daylight atmosphere */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/35 via-transparent to-white/20" />
        </div>
      ) : null}

      <div aria-hidden="true" className="halftone halftone-fade absolute inset-0 opacity-50 dark:opacity-20" />
      <SpiderWeb className="-right-40 -top-32 w-[36rem] opacity-[0.1]" />

      <div className="relative">
        <div className="section-wrap">
          <SectionHeading id="projects-title" chapter="CHAPTER 04 — THE SPIDER LAB" title="EVERY HERO BUILDS SOMETHING." highlight="BUILDS SOMETHING." sfx="BOOM!">
            Pick an issue from the library. Swipe, scroll or use the arrow keys to browse.
          </SectionHeading>
        </div>

        {/* Library carousel */}
        <Reveal>
          <div className="relative">
            <div
              ref={trackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Projects"
              tabIndex={-1}
              onKeyDown={onKeyDown}
              className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto scroll-smooth px-[max(1.25rem,calc((100vw-80rem)/2+2.5rem))] pb-12 pt-4 [scroll-padding-inline:1.25rem]"
            >
              {projects.map((p, i) => (
                <ProjectCard key={p.slug} project={p} onOpen={open} priority={i === 0} />
              ))}
              <div aria-hidden="true" className="w-px shrink-0" />
            </div>

            {/* Edge fades */}
            <div aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-bg-soft to-transparent transition-opacity sm:w-20", edge.start && "opacity-0")} />
            <div aria-hidden="true" className={cn("pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bg-soft to-transparent transition-opacity sm:w-20", edge.end && "opacity-0")} />
          </div>
        </Reveal>

        {/* Controls */}
        <div className="section-wrap mt-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="group" aria-label="Choose project">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-label={`Go to project ${i + 1}: ${p.title}`}
                aria-current={current === i}
                onClick={() => scrollToIndex(i)}
                className="grid h-6 place-items-center px-1"
              >
                <span className={cn("block h-2 rounded-full transition-all duration-300", current === i ? "w-9 bg-spider-red" : "w-2 bg-fg/30 hover:bg-fg/60")} />
              </button>
            ))}
            <span className="ml-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex gap-2">
            <button type="button" onClick={() => scrollByCard(-1)} disabled={edge.start} aria-label="Previous project" className="grid h-12 w-12 place-items-center border-2 border-fg/70 transition-all hover:bg-spider-red hover:text-white disabled:pointer-events-none disabled:opacity-30">
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scrollByCard(1)} disabled={edge.end} aria-label="Next project" className="grid h-12 w-12 place-items-center border-2 border-fg/70 transition-all hover:bg-spider-red hover:text-white disabled:pointer-events-none disabled:opacity-30">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <ProjectModal projects={projects} activeSlug={activeSlug} onClose={close} onChange={setActiveSlug} />
    </section>
  );
}
