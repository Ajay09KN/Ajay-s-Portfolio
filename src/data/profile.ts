import type { SocialLinks } from "@/types";

/* ───────────────────────────────────────────────────────────────
 * CENTRAL PROFILE CONFIG — edit your details here, nowhere else.
 * Nothing below is invented: it is exactly what you provided.
 * ─────────────────────────────────────────────────────────────── */

export const profile = {
  name: "Ajay Kumar Naroliya",
  firstName: "Ajay",
  brand: "AJAYVERSE",
  identity: "I AM SPIDER-MAN.",
  role: "Computer Science Engineering Student and Aspiring Software Developer",
  heroSubtitle: "Computer Science Engineering Student | Developer | AI Enthusiast",
  heroDescription:
    "With great code comes great responsibility. I build digital experiences, solve problems, and explore the future of technology.",

  education: {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    branch: "Computer Science and Engineering",
    university: "SVVV, Indore",
    graduation: "2027",
  },

  /**
   * ⚠ You did not give a location. "Indore" is taken from your university.
   * Change it to your real city if it differs.
   */
  location: "Indore, Madhya Pradesh, India",

  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full Stack Development",
    "Data Analysis",
    "Software Engineering",
    "Problem Solving",
    "Web Technologies",
  ],

  /** Derived from your interests; edit freely. */
  currentFocus: ["Full Stack Development", "AI & Machine Learning", "Problem Solving"],

  about: [
    "I'm Ajay Kumar Naroliya, a Computer Science Engineering student passionate about building meaningful digital experiences.",
    "I enjoy exploring software development, artificial intelligence, machine learning, and problem-solving.",
    "Like Spider-Man, I believe that responsibility, continuous learning, and determination make the difference.",
  ],

  /**
   * ⚠ Add your real URLs. A button is only shown when its value is non-empty,
   * so no fake or dead links are ever rendered.
   *   github:   "https://github.com/your-username"
   *   linkedin: "https://www.linkedin.com/in/your-handle"
   *   email:    "you@example.com"
   */
  socials: {
    github: "https://github.com/Ajay09KN",
    linkedin: "https://www.linkedin.com/in/ajay-naroliya-43a9283b2/",
    email: "aknaroliya@gmail.com",
  } satisfies SocialLinks,

  resume: {
    /** Put your PDF at public/resume/ajay-resume.pdf */
    href: "/resume/ajay-resume.pdf",
    fileName: "ajay-resume.pdf",
  },
} as const;

export type Profile = typeof profile;
