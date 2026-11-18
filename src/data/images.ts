import type { ImageSlotKey } from "@/types";

/* ───────────────────────────────────────────────────────────────
 * IMAGE SLOTS
 *
 * Each slot lists candidate files in priority order. At build/request time the
 * server picks the FIRST candidate that exists in /public, so:
 *   • drop in the file you actually want (first in the list) and it is used
 *     automatically; 
 *   • until then a lower-priority fallback is used;
 *   • if none exist, an on-brand placeholder showing the expected filename
 *     is rendered — never a broken image icon.
 * ─────────────────────────────────────────────────────────────── */

export interface SlotCandidate {
  src: string;
  /** Single-colour ink art; inverted by CSS in dark mode. */
  silhouette?: boolean;
}

export interface SlotConfig {
  alt: string;
  candidates: SlotCandidate[];
}

const c = (src: string, silhouette?: boolean): SlotCandidate => ({ src, silhouette });

export const imageSlots: Record<ImageSlotKey, SlotConfig> = {
  /* Preloader backdrop — your supplied image. */
  loadingBg: {
    alt: "Spider-Man crouching in an Iron Spider suit beneath a web of light",
    candidates: [
      c("/images/backgrounds/background-spiderman-loading.jpg"),
      c("/images/backgrounds/background-spiderman-loading.webp"),
      c("/images/backgrounds/background-spiderman-loading.png"),
    ],
  },

  /* Dark-mode atmosphere. */
  cityNight: {
    alt: "New York City skyline at night, reflected in the river",
    candidates: [c("/images/backgrounds/new-york-night.jpg"), c("/images/backgrounds/new-york-city.jpg")],
  },

    /* Light-mode atmosphere — New York City in daylight. */
  cityDay: {
    alt: "New York City skyline in bright daylight with a clear blue sky",
    candidates: [
      c("/images/backgrounds/new-york-day.jpg"),
      c("/images/backgrounds/new-york-day.webp"),
      c("/images/backgrounds/new-york-day.png"),
    ],
  },

  cityDark: {
    alt: "Neon-lit city towers at night",
    candidates: [c("/images/backgrounds/city-dark.jpg")],
  },

  /* Hero — large cinematic Spider-Man. */
  hero: {
    alt: "Spider-Man in a black suit crouching, ready to leap",
    candidates: [
      c("/images/spiderman/hero-spiderman.png"),
      c("/images/spiderman/spiderman-swinging.jpg"),
      c("/images/spiderman/spiderman-black-suit.jpg"),
    ],
  },

  /* About — a DIFFERENT Spider-Man image from the hero. */
  about: {
    alt: "Spider-Man in an Iron Spider suit",
    candidates: [
      c("/images/spiderman/spiderman-about.png"),
      c("/images/spiderman/spiderman-miles-morales.jpg"),
      c("/images/spiderman/spiderman-red-blue-suit.jpg"),
      // Last resort: reuse the (differently cropped) loading key art.
      c("/images/backgrounds/background-spiderman-loading.jpg"),
    ],
  },

  /* Skills — Spider-Man swinging, web shooting, glass shattering. */
  skills: {
    alt: "Spider-Man shooting a web while shattered glass flies around him",
    candidates: [c("/images/spiderman/spiderman-skills.jpg"), c("/images/spiderman/spiderman-action.jpg")],
  },

  /* Contact — web-shooting artwork, else the ink silhouette. */
  contact: {
    alt: "Spider-Man silhouette in a crouching pose",
    candidates: [
      c("/images/spiderman/spiderman-web-shooting.png"),
      c("/images/spiderman/spiderman-web-shooting.jpg"),
      c("/images/spiderman/spiderman-silhouette.png", true),
    ],
  },
};

/** File extensions tried (in order) for project cover art. */
export const coverExtensions = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"] as const;
