import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Sfx } from "./Sfx";
import { TextReveal } from "./TextReveal";

interface SectionHeadingProps {
  /** e.g. "CHAPTER 01 — ORIGIN STORY" */
  chapter: string;
  title: string;
  /** Phrase inside `title` painted with the red→blue gradient. */
  highlight?: string;
  /** Comic sound effect floated beside the heading, e.g. "THWIP!" */
  sfx?: string;
  id: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({ chapter, title, highlight, sfx, id, align = "left", className, children }: SectionHeadingProps) {
  return (
    <header className={cn("relative mb-12 max-w-4xl md:mb-16", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <span className="chapter-tag">{chapter}</span>
      </Reveal>
      <TextReveal
        as="h2"
        id={id}
        text={title}
        highlight={highlight}
        className="mt-5 font-display text-[clamp(2.4rem,6.4vw,5rem)] uppercase leading-[0.96] tracking-[0.012em]"
      />
      {children ? (
        <Reveal delay={0.15} className="mt-5 max-w-2xl text-lg text-muted">
          {children}
        </Reveal>
      ) : null}
      {sfx ? (
        <Sfx className="pointer-events-none absolute -right-2 -top-6 hidden sm:grid md:-right-10 lg:-right-28" size={120} rotate={10}>
          {sfx}
        </Sfx>
      ) : null}
    </header>
  );
}
