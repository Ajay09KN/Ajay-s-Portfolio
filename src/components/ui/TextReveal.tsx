"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { useAppReady } from "@/components/providers/ReadyContext";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface TextRevealProps {
  text: string;
  as?: Tag;
  id?: string;
  className?: string;
  /** Extra classes for every word (e.g. an outline). */
  wordClassName?: string;
  /** A phrase inside `text` that is rendered with `highlightClassName`. */
  highlight?: string;
  highlightClassName?: string;
  delay?: number;
  stagger?: number;
  mode?: "view" | "ready";
}

/** Word-by-word masked slide-up. The full sentence is exposed to assistive tech
 *  through aria-label while the animated spans are hidden from it. */
export function TextReveal({
  text,
  as: Tag = "span",
  id,
  className,
  wordClassName,
  highlight,
  highlightClassName = "text-gradient",
  delay = 0,
  stagger = 0.07,
  mode = "view",
}: TextRevealProps) {
  const ready = useAppReady();
  const words = text.split(" ");
  const hlStart = highlight ? text.indexOf(highlight) : -1;
  const hlEnd = hlStart >= 0 && highlight ? hlStart + highlight.length : -1;
  // Start index of each word within `text` (computed up-front: no mutation during render).
  const starts = words.reduce<number[]>((acc, w, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + words[i - 1].length + 1);
    return acc;
  }, []);

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const wordStart = starts[i];
          const highlighted = hlStart >= 0 && wordStart >= hlStart && wordStart < hlEnd;
          const transition = { duration: 0.75, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] as const };
          return (
            <Fragment key={`${word}-${i}`}>
            {/* The observed element is the (visible) clipping wrapper: observing the inner
                span would never fire, because it starts fully clipped by this wrapper. */}
            <motion.span
              className="inline-block overflow-hidden whitespace-nowrap pb-[0.12em] pr-[0.08em] align-bottom [margin-bottom:-0.12em] [margin-right:-0.08em]"
              initial="hidden"
              {...(mode === "ready"
                ? { animate: ready ? "shown" : "hidden" }
                : { whileInView: "shown", viewport: { once: true, margin: "0px 0px -8% 0px" } })}
            >
              <motion.span
                className={cn("tr-inner inline-block will-change-transform", wordClassName, highlighted && highlightClassName)}
                variants={{ hidden: { y: "115%" }, shown: { y: 0, transition } }}
              >
                {word}
              </motion.span>
            </motion.span>
            {/* The space lives OUTSIDE the clipped wrapper so it can't collapse. */}
            {i < words.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </span>
    </Tag>
  );
}
