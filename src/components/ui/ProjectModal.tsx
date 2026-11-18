"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, ImageIcon, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useAssets } from "@/components/providers/AssetsProvider";
import { cn, externalLinkProps, isDev } from "@/lib/utils";
import type { Project } from "@/types";
import { AssetImage } from "./AssetImage";
import { StatusBadge } from "./ProjectCard";
import { GithubIcon } from "./SocialLinks";

interface ProjectModalProps {
  projects: Project[];
  activeSlug: string | null;
  onClose: () => void;
  onChange: (slug: string) => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const noopSubscribe = () => () => {};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h3 className="mb-2.5 flex items-center gap-2 font-display text-lg uppercase tracking-[0.14em]">
        <span aria-hidden="true" className="h-4 w-1.5 bg-spider-red" />
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Accessible dialog: focus trap, Escape, outside-click, scroll lock,
 *  ←/→ to move between projects, focus returns to the opener on close. */
export function ProjectModal({ projects, activeSlug, onClose, onChange }: ProjectModalProps) {
  const { projects: covers } = useAssets();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const index = projects.findIndex((p) => p.slug === activeSlug);
  const project = index >= 0 ? projects[index] : null;
  const open = Boolean(project);

  const go = useCallback(
    (delta: number) => {
      if (index < 0) return;
      onChange(projects[(index + delta + projects.length) % projects.length].slug);
    },
    [index, projects, onChange],
  );

  // Scroll lock while open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [open]);

  // Move focus into the dialog when it opens.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [open]);

  // Reset the scroll position when switching projects.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [activeSlug]);

  // Keyboard: Escape, arrows, Tab trap.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight" && !(e.target as HTMLElement).closest("input, textarea")) {
        go(1);
      } else if (e.key === "ArrowLeft" && !(e.target as HTMLElement).closest("input, textarea")) {
        go(-1);
      } else if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        const activeEl = document.activeElement;
        if (e.shiftKey && (activeEl === first || !panelRef.current.contains(activeEl))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (activeEl === last || !panelRef.current.contains(activeEl))) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  if (!mounted) return null;

  const cover = project ? covers[project.slug] : null;

  return createPortal(
    <AnimatePresence>
      {project && cover ? (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className={cn("comic-panel relative flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden bg-surface text-fg", "!shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_40px_120px_-20px_rgba(0,0,0,0.9)]")}
            data-accent={project.accent}
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3 border-b border-line-soft bg-bg-soft px-4 py-2.5 sm:px-6">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-muted">
                Project {index + 1} / {projects.length}
              </p>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="grid h-10 w-10 place-items-center border border-line-soft transition-colors hover:bg-spider-red hover:text-white">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next project" className="grid h-10 w-10 place-items-center border border-line-soft transition-colors hover:bg-spider-red hover:text-white">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" data-autofocus onClick={onClose} aria-label="Close project details" className="ml-1 grid h-10 w-10 place-items-center bg-spider-red text-white transition-transform hover:scale-105">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div ref={scrollRef} className="overflow-y-auto overscroll-contain">
              {/* Hero art */}
              <div className="relative aspect-[16/8] w-full bg-ink sm:aspect-[16/6.5]">
                <AssetImage image={cover} sizes="(min-width:1024px) 56rem, 100vw" className="absolute inset-0" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-4 sm:left-6 sm:right-6">
                  <span className="bg-spider-red px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-white shadow-[3px_3px_0_#050505]">ISSUE #{project.issue}</span>
                  <StatusBadge status={project.status} />
                </div>
              </div>

              <div className="px-4 pb-8 pt-2 sm:px-8">
                <h2 id={titleId} className="font-display text-[clamp(1.7rem,4.6vw,2.7rem)] uppercase leading-[1.05] tracking-[0.02em]">
                  {project.title}
                </h2>
                <p className="mt-2 font-comic text-xl tracking-[0.08em] text-red-text">{project.tagline}</p>

                <Section title="Overview">
                  <p className="leading-relaxed text-muted">{project.overview}</p>
                </Section>

                <div className="grid gap-x-8 sm:grid-cols-2">
                  <Section title="Problem">
                    <p className="leading-relaxed text-muted">{project.problem}</p>
                  </Section>
                  <Section title="Solution">
                    <p className="leading-relaxed text-muted">{project.solution}</p>
                  </Section>
                </div>

                <div className="grid gap-x-8 sm:grid-cols-2">
                  <Section title="Features">
                    <ul className="space-y-1.5">
                      {project.features.map((f) => (
                        <li key={f} className="flex gap-2.5 leading-snug">
                          <span aria-hidden="true" className="mt-[0.45rem] h-2 w-2 shrink-0 rotate-45 bg-spider-red" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Section>
                  <Section title="Technology stack">
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <li key={t} className="border-2 border-fg/70 px-2.5 py-1 font-mono text-xs uppercase tracking-wider">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </Section>
                </div>

                <Section title="Screenshots">
                  {project.screenshots.length ? (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {project.screenshots.map((src, i) => (
                        <li key={src} className="relative aspect-video overflow-hidden border border-line-soft bg-ink">
                          <AssetImage
                            image={{ src, alt: `${project.title} screenshot ${i + 1}`, expected: src }}
                            sizes="(min-width:640px) 26rem, 100vw"
                            className="absolute inset-0"
                          />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="grid place-items-center gap-1.5 border-2 border-dashed border-line-soft bg-bg-soft px-4 py-8 text-center">
                      <ImageIcon className="h-6 w-6 text-muted" aria-hidden="true" />
                      <p className="font-display text-lg uppercase tracking-[0.12em]">Screenshots coming soon</p>
                      {isDev ? <p className="font-mono text-xs text-muted">Add paths to `screenshots` in src/data/projects.ts</p> : null}
                    </div>
                  )}
                </Section>

                {project.links.github || project.links.live ? (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.github ? (
                      <a href={project.links.github} {...externalLinkProps(project.links.github)} className="inline-flex h-12 items-center gap-2 border-2 border-fg px-6 font-display uppercase tracking-[0.1em] transition-colors hover:bg-fg hover:text-bg">
                        <GithubIcon className="h-5 w-5" /> GitHub
                      </a>
                    ) : null}
                    {project.links.live ? (
                      <a href={project.links.live} {...externalLinkProps(project.links.live)} className="inline-flex h-12 items-center gap-2 bg-[linear-gradient(120deg,#E62429,#0878D1)] px-6 font-display uppercase tracking-[0.1em] text-white transition-transform hover:scale-105">
                        <ExternalLink className="h-5 w-5" aria-hidden="true" /> Live demo
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
