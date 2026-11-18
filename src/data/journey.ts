import type { Achievement, AchievementCategory, JourneyStep } from "@/types";

/* The learning journey — built only from what you told me. No employment
 * history, no invented dates. `period` is only set where you gave a fact. */

export const journey: JourneyStep[] = [
  {
    id: "education",
    title: "Computer Science Engineering",
    period: "B.Tech · Expected 2027",
    description:
      "Pursuing a Bachelor of Technology in Computer Science and Engineering at SVVV, Indore.",
    tags: ["B.Tech CSE", "SVVV, Indore"],
  },
  {
    id: "fundamentals",
    title: "Programming Fundamentals",
    description:
      "Building a strong base in programming and problem solving with C++, Python, JavaScript and SQL.",
    tags: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    id: "web",
    title: "Web Development",
    description:
      "Learning how the web is built — structure, style and behaviour with HTML5, CSS3 and JavaScript.",
    tags: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    description:
      "Connecting interfaces to servers and databases with React, TypeScript, Node.js, Express.js, Next.js, REST APIs, MongoDB and MySQL.",
    tags: ["React", "TypeScript", "Node.js", "Next.js", "MongoDB", "MySQL"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning Exploration",
    description:
      "Exploring artificial intelligence, machine learning and data analysis, and how they can power real products.",
    tags: ["Machine Learning", "Artificial Intelligence", "Data Analysis"],
  },
  {
    id: "projects",
    title: "Personal Projects",
    description:
      "Turning learning into shipped work: CareerPilot AI, an unauthorized-construction monitoring platform and a Spotify-inspired music interface.",
    tags: ["CareerPilot AI", "Construction Monitoring", "Spotify Clone"],
  },
  {
    id: "learning",
    title: "Continuous Learning",
    description:
      "Responsibility, continuous learning and determination — the mission never really ends.",
    tags: ["Always leveling up"],
  },
];

/* ── Achievements ─────────────────────────────────────────────────
 * Intentionally EMPTY: nothing was provided, so nothing is invented.
 * Add entries below and the section fills itself in, e.g.:
 *
 *   {
 *     id: "aws-cloud-practitioner",
 *     category: "certification",
 *     title: "Your real certificate title",
 *     issuer: "Issuing organisation",
 *     date: "2026",
 *     link: "https://…",              // optional
 *   },
 */
export const achievements: Achievement[] = [];

export const achievementCategories: { id: AchievementCategory; label: string; blurb: string }[] = [
  { id: "certification", label: "Certifications", blurb: "Verified credentials and courses" },
  { id: "technical", label: "Technical Achievements", blurb: "Things built, shipped and solved" },
  { id: "coding", label: "Coding Milestones", blurb: "Streaks, problems and personal bests" },
  { id: "learning", label: "Learning Milestones", blurb: "New skills unlocked" },
  { id: "competition", label: "Competitions", blurb: "Hackathons and contests" },
];
