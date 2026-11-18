import type { SkillCategory } from "@/types";

/* Skills exactly as provided. No percentages or proficiency scores on purpose. */

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    caption: "THE CORE POWERS",
    accent: "red",
    skills: [{ name: "C++", glyph: "C++" }, { name: "Python", glyph: "Py" }, { name: "JavaScript", glyph: "JS" }, { name: "SQL", glyph: "SQL" }],
  },
  {
    id: "frontend",
    label: "Frontend",
    caption: "WHAT THE CITY SEES",
    accent: "blue",
    skills: [
      { name: "HTML5", glyph: "H5" },
      { name: "CSS3", glyph: "C3" },
      { name: "React", glyph: "Re" },
      { name: "TypeScript", glyph: "TS" },
      { name: "Tailwind CSS", glyph: "Tw" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    caption: "BEHIND THE MASK",
    accent: "red",
    skills: [
      { name: "Node.js", glyph: "No" },
      { name: "Express.js", glyph: "Ex" },
      { name: "Next.js", glyph: "Nx" },
      { name: "REST APIs", glyph: "API" },
    ],
  },
  {
    id: "database",
    label: "Database",
    caption: "THE WEB OF DATA",
    accent: "blue",
    skills: [{ name: "MongoDB", glyph: "Mo" }, { name: "MySQL", glyph: "My" }],
  },
  {
    id: "tools",
    label: "Tools",
    caption: "THE GADGET BELT",
    accent: "red",
    skills: [
      { name: "Git", glyph: "Git" },
      { name: "GitHub", glyph: "GH" },
      { name: "VS Code", glyph: "VS" },
      { name: "Postman", glyph: "Pm" },
      { name: "Vercel", glyph: "▲" },
    ],
  },
  {
    id: "ai-data",
    label: "AI & Data",
    caption: "THE FUTURE LAB",
    accent: "blue",
    skills: [
      { name: "Machine Learning", glyph: "ML" },
      { name: "Artificial Intelligence", glyph: "AI" },
      { name: "Data Analysis", glyph: "DA" },
    ],
  },
];
