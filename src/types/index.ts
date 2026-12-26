/* Shared types for AJAYVERSE. Keep this file free of React / Node imports so
 * it can be used by both client components and API route handlers. */

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  email?: string;
}

export type SkillCategoryId = "programming" | "frontend" | "backend" | "database" | "tools" | "ai-data";

export interface Skill {
  name: string;
  /** Short monogram shown in the skill card (auto-derived when omitted). */
  glyph?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  /** Short comic-style caption under the category label. */
  caption: string;
  accent: "red" | "blue";
  skills: Skill[];
}

export type ProjectStatus = "completed" | "in-progress" | "prototype" | "archived";

export interface ProjectLinks {
  github?: string;
  live?: string;
}

export interface Project {
  slug: string;
  /** Display number on the "comic cover", e.g. "01". */
  issue: string;
  title: string;
  /** Short one-line hook shown on the card. */
  tagline: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  /** Public path WITHOUT extension, e.g. /images/projects/careerpilot */
  cover: string;
  accent: "red" | "blue" | "purple";
  /** Leave undefined until you want a status badge to be shown. */
  status?: ProjectStatus;
  links: ProjectLinks;
  /** Public image paths, e.g. /images/projects/careerpilot-1.jpg */
  screenshots: string[];
}

export interface JourneyStep {
  id: string;
  title: string;
  /** Optional free-text period (e.g. "Expected 2027"). Never invented. */
  period?: string;
  description: string;
  tags: string[];
}

export type AchievementCategory =
  | "certification"
  | "technical"
  | "coding"
  | "learning"
  | "competition";

export interface Achievement {
  id: string;
  title: string;
  category: AchievementCategory;
  description?: string;
  issuer?: string;
  date?: string;
  link?: string;
}

/** An image slot after the server has checked which file actually exists. */
export interface ResolvedImage {
  /** Public URL of the first candidate that exists on disk, or null. */
  src: string | null;
  alt: string;
  /** The preferred file path, shown by placeholders so you know what to add. */
  expected: string;
  /** True for single-colour ink art that must be inverted in dark mode. */
  silhouette?: boolean;
  /** True when the preferred file was missing and a fallback was used. */
  usedFallback?: boolean;
}

export type ImageSlotKey =
  | "loadingBg"
  | "cityNight"
  | "cityDark"
  | "cityDay"
  | "hero"
  | "about"
  | "skills"
  | "contact";

export interface ResolvedAssets {
  slots: Record<ImageSlotKey, ResolvedImage>;
  projects: Record<string, ResolvedImage>;
  logos: { dark: string | null; light: string | null };
  resume: { available: boolean; href: string };
}

export interface ContactSuccess {
  ok: true;
  message: string;
  delivered: { stored: boolean; emailed: boolean };
}

export interface ContactFailure {
  ok: false;
  error: string;
  code: string;
  fieldErrors?: Record<string, string[]>;
}

export type ContactResponse = ContactSuccess | ContactFailure;
