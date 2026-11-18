/* Site-wide configuration: SEO, preloader timing, logos, theme.
 * Personal details live in ./profile.ts. */

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteConfig = {
  name: "AJAYVERSE",
  title: "AJAYVERSE | Ajay Kumar Naroliya — Developer Portfolio",
  description:
    "Explore the digital universe of Ajay Kumar Naroliya, a Computer Science Engineering student passionate about software development, AI, and technology.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000").replace(/\/$/, ""),
  version: "1.0.0",
  tagline: "WITH GREAT CODE COMES GREAT RESPONSIBILITY.",

  /** Preloader behaviour. durationMs is the target length of the 0 → 100% run. */
  loader: {
    durationMs: 7500,
    /** Pause on 100% before the exit transition starts. */
    holdMs: 450,
    exitMs: 900,
  },

  /** Logos are swapped by CSS the moment the theme class changes. */
  logos: {
    dark: "/images/logo/spider-logo-dark.png",
    light: "/images/logo/spider-logo-light.png",
  },

  theme: {
    storageKey: "ajayverse-theme",
    /** "dark" | "light" | "system" */
    default: "dark",
  },

  brandColors: {
    spiderRed: "#E62429",
    deepBlack: "#050505",
    midnightBlack: "#0A0A0E",
    spiderBlue: "#0878D1",
    electricBlue: "#00A8FF",
    white: "#FFFFFF",
    comicGray: "#B9BEC7",
  },
} as const;

export type SiteConfig = typeof siteConfig;
