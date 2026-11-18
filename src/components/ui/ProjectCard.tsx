"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useAssets } from "@/components/providers/AssetsProvider";
import { cn, externalLinkProps } from "@/lib/utils";
import type { Project, ProjectStatus } from "@/types";
import { AssetImage } from "./AssetImage";
import { GithubIcon } from "./SocialLinks";

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  prototype: "Prototype",
  archived: "Archived",
};

/** Only rendered when a status was actually configured — never invented. */
export function StatusBadge({ status, className }: { status?: ProjectStatus; className?: string }) {
  if (!status) return null;
  return (
    <span className={cn("inline-flex items-center gap-1.5 border border-white/30 bg-black/60 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-white backdrop-blur", className)}>
      <span aria-hidden="true" className={cn("h-1.5 w-1.5 rounded-full", status === "completed" ? "bg-emerald-400" : status === "in-progress" ? "bg-amber-400" : "bg-electric")} />
      {STATUS_LABEL[status]}
    </span>
  );
}

interface ProjectCardProps {
  project: Project;
  onOpen: (slug: string, trigger: HTMLElement) => void;
  priority?: boolean;
}

export function ProjectCard({ project, onOpen, priority }: ProjectCardProps) {
  const { projects } = useAssets();
  const cover = projects[project.slug];
  const { github, live } = project.links;

  return (
    <article
      aria-labelledby={`proj-${project.slug}`}
      data-project-card
      className={cn(
        "group/card comic-panel relative flex h-full w-[min(84vw,25rem)] shrink-0 snap-center flex-col overflow-hidden sm:w-[27rem] lg:w-[29rem]",
        "transition-transform duration-500 ease-out hover:-translate-y-2 focus-within:-translate-y-2",
      )}
      data-accent={project.accent}
    >
      {/* Cover art */}
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <AssetImage
          image={cover}
          sizes="(min-width:1024px) 29rem, 90vw"
          priority={priority}
          className="absolute inset-0 transition-transform duration-700 ease-out group-hover/card:scale-[1.06]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.35)_0%,transparent_35%,rgba(5,5,5,0.85)_100%)]" />
        <div aria-hidden="true" className="halftone absolute inset-0 opacity-25 mix-blend-overlay" />

        {/* comic cover masthead */}
        <span className="absolute left-0 top-0 bg-spider-red px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-white shadow-[3px_3px_0_#050505]">THE SPIDER LAB</span>
        <StatusBadge status={project.status} className="absolute right-3 top-3" />
        <span aria-hidden="true" className="absolute bottom-1 right-3 font-display text-[5.5rem] leading-none text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.85)]">
          {project.issue}
        </span>
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[linear-gradient(90deg,#E62429,#00A8FF)] transition-transform duration-500 group-hover/card:scale-x-100 group-focus-within/card:scale-x-100" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-red-text">ISSUE #{project.issue}</p>
        <h3 id={`proj-${project.slug}`} className="mt-1.5 font-display text-[1.45rem] uppercase leading-[1.08] tracking-[0.03em] sm:text-[1.6rem]">
          {project.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.98rem] leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
          {project.stack.map((t) => (
            <li key={t} className="border border-line-soft bg-bg-soft px-2 py-1 font-mono text-[0.68rem] uppercase tracking-wider">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          <button
            type="button"
            onClick={(e) => onOpen(project.slug, e.currentTarget)}
            aria-haspopup="dialog"
            aria-label={`View details: ${project.title}`}
            className="group/btn inline-flex h-11 items-center gap-2 bg-[linear-gradient(120deg,#E62429,#0878D1)] px-5 font-display text-[0.95rem] uppercase tracking-[0.1em] text-white transition-transform hover:scale-105 active:scale-95"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden="true" />
          </button>
          {github ? (
            <a href={github} {...externalLinkProps(github)} aria-label={`${project.title} on GitHub`} className="grid h-11 w-11 place-items-center border-2 border-fg/70 transition-colors hover:bg-fg hover:text-bg">
              <GithubIcon className="h-5 w-5" />
            </a>
          ) : null}
          {live ? (
            <a href={live} {...externalLinkProps(live)} aria-label={`${project.title} live demo`} className="inline-flex h-11 items-center gap-1.5 border-2 border-fg/70 px-3 font-display text-sm uppercase tracking-[0.1em] transition-colors hover:bg-fg hover:text-bg">
              Live <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
