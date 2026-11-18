import type { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "contact", label: "Contact", href: "#contact" },
];

/** Every section id on the page (some are not in the navbar). */
export const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "achievements",
  "resume",
  "contact",
] as const;
