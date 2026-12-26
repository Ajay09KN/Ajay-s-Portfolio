import type { Project } from "@/types";

/* ───────────────────────────────────────────────────────────────
 * PROJECTS — fully editable.
 *
 *  • title / description / stack / features come straight from your brief.
 *  • `problem` and `solution` are short drafts DERIVED from those
 *    descriptions so the details modal is complete — rewrite them in your
 *    own words whenever you like.
 *  • `status`, `links.github`, `links.live` and `screenshots` are left empty
 *    on purpose. The UI hides every button / badge that has no value, so
 *    nothing fake is ever displayed. Fill them in when ready:
 *
 *      status: "completed",                        // completed | in-progress | prototype | archived
 *      links: { github: "https://github.com/you/repo", live: "https://..." },
 *      screenshots: ["/images/projects/careerpilot-1.jpg"],
 *
 *  • Cover art: drop `careerpilot.jpg` (or .png/.webp) into
 *    public/images/projects/ and it replaces the built-in SVG cover.
 * ─────────────────────────────────────────────────────────────── */

export const projects: Project[] = [
  {
    slug: "careerpilot-ai",
    issue: "01",
    title: "CareerPilot AI",
    tagline: "AI-powered career development.",
    description:
      "An AI-powered career development platform designed to help users explore career opportunities and improve their professional readiness.",
    overview:
      "CareerPilot AI is an AI-powered career development platform designed to help users explore career opportunities and improve their professional readiness. It combines AI career assistance, chat, career-related features, user authentication and a personal dashboard.",
    problem:
      "Exploring career opportunities and understanding how ready you are for them can feel scattered across many different tools and sources.",
    solution:
      "CareerPilot AI brings AI-assisted guidance, chat functionality and career-focused features into one place, with user accounts and a dashboard to keep everything organised.",
    features: [
      "AI career assistance",
      "Chat functionality",
      "Career-related features",
      "User authentication",
      "Dashboard",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "AI APIs"],
    cover: "/images/projects/careerpilot",
    accent: "blue",
    links: {},
    screenshots: [],
  },
  {
    slug: "unauthorized-construction-monitoring",
    issue: "02",
    title: "Online Monitoring of Unauthorized Construction Across the City",
    tagline: "Image-based construction monitoring.",
    description:
      "A platform designed to help monitor potentially unauthorized construction using uploaded images and image-analysis technology.",
    overview:
      "A platform designed to help monitor potentially unauthorized construction using uploaded images and image-analysis technology, with a dashboard, reports, analytics, alerts and user management.",
    problem:
      "Keeping track of potentially unauthorized construction across an entire city is hard to do manually.",
    solution:
      "Users upload images that are processed with image-analysis technology; the results surface in a dashboard with reports, analytics and alerts, managed through user accounts.",
    features: [
      "Dashboard",
      "Image upload",
      "Image analysis",
      "Reports",
      "Analytics",
      "Alerts",
      "User management",
    ],
    stack: ["React", "Node.js", "Python", "Image-processing libraries"],
    cover: "/images/projects/construction-monitoring",
    accent: "red",
    links: {},
    screenshots: [],
  },
  {
    slug: "spotify-clone",
    issue: "03",
    title: "Spotify Clone",
    tagline: "A music streaming interface.",
    description:
  "A responsive music streaming web application inspired by Spotify, featuring an interactive music player, dynamic song listings, and seamless audio playback.",
    overview:
      "A music streaming interface inspired by Spotify, built with the web fundamentals: a responsive layout, a song list and working audio playback controls.",
    problem:
      "A hands-on way to practise how a streaming interface is structured and how it behaves in the browser.",
    solution:
      "A responsive music interface with a song list and play / pause controls driving real audio playback, built with HTML, CSS and JavaScript.",
    features: [
      "Music interface",
      "Play and pause controls",
      "Song listing",
      "Audio playback",
      "Responsive UI",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    cover: "/images/projects/spotify-clone",
    accent: "red",
    links: {},
    screenshots: [],
  },
  {
  slug: "ajayverse",
  issue: "04",
  title: "AJAYVERSE – Personal Developer Portfolio",
  tagline: "A cinematic digital space to showcase my development journey.",
  description:
    "A modern, interactive developer portfolio designed to showcase my skills, projects, experience, achievements and professional journey through a futuristic Spider-Man-inspired interface.",
  overview:
    "AJAYVERSE is a personal portfolio website featuring a cinematic user experience, animated backgrounds, interactive project showcases, responsive layouts and a contact system. It provides a central place to explore my technical skills, development projects and professional journey.",
  problem:
    "Traditional portfolios often lack personality, interactive experiences and an engaging way to present a developer's work and technical abilities.",
  solution:
    "AJAYVERSE combines modern web technologies, immersive animations and a visually engaging interface to present my projects, skills and experience while allowing visitors and recruiters to connect with me.",
  features: [
    "Interactive Homepage",
    "About Me Section",
    "Technical Skills Showcase",
    "Project Portfolio",
    "Experience & Education Timeline",
    "Achievements & Certifications",
    "Resume Download",
    "Contact Form",
    "Animated Particle Background",
    "Responsive Design",
    "Dark-Themed UI",
    "Backend API Integration",
  ],
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Motion",
    "MongoDB",
    "Mongoose",
    "Resend",
    "Vercel",
  ],
  cover: "/images/projects/ajayverse",
  accent: "purple",
  links: {
    live: "https://ajayverse.vercel.app/",
    github: "https://github.com/Ajay09KN/Ajay-s-Portfolio",
  },
  screenshots: [],
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
