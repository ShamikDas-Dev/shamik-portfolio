export const site = {
  name: "Shamik Das",
  shortName: "shamik",
  title: "Shamik Das - Developer Portfolio",
  description:
    "Computer Science & Technology student building software, AI experiments and interactive systems.",
  role: "Computer Science & Technology Student",
  location: "Kolkata, India",
  university: "Adamas University",
  email: "dasshamik6@gmail.com",
  github: "https://github.com/ShamikDas-Dev",
  githubHandle: "@ShamikDas-Dev",
  linkedin: "https://www.linkedin.com/in/shamik-das-tech/",
  resume: "https://www.linkedin.com/in/shamik-das-tech/",
  focus: ["AI / ML", "Computer Vision", "Web Development"],
  stack: {
    languages: ["C", "JavaScript", "Python"],
    frontend: ["HTML", "CSS", "React", "Tailwind CSS"],
    tools: ["Git", "GitHub", "VS Code", "Firebase"],
  },
} as const;

export type Project = {
  slug: string;
  name: string;
  status: string;
  categories: string;
  statement: string;
  summary: string;
  cover: string;
  coverTone: string;
  live?: string;
  github?: string;
  stack: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "rigor",
    name: "Rigor",
    status: "Active",
    categories: "Personal · AI Fitness · Computer Vision",
    statement:
      "A computer-vision fitness interface that recognizes exercise movement and gives responsive form feedback.",
    summary:
      "Rigor turns a webcam into a coach. Using pose estimation, it tracks reps and form cues so practice sessions feel immediate and useful — without extra hardware.",
    cover: "/images/rigor-cover.jpg",
    coverTone: "#2F6F6B",
    live: "https://rigor-fit.vercel.app/",
    github: "https://github.com/ShamikDas-Dev/Rigor",
    stack: ["React", "MediaPipe", "JavaScript", "Computer Vision"],
    highlights: [
      "Pose estimation for exercise recognition",
      "Live form feedback during reps",
      "Browser-first interface with no install step",
    ],
  },
  {
    slug: "smarthr",
    name: "SmartHR",
    status: "Completed",
    categories: "Web App · HR Management · CRUD",
    statement:
      "A web-based HR system for employee records, authentication, and CRUD-driven workflows.",
    summary:
      "SmartHR organizes everyday HR tasks into a clean authenticated dashboard — hiring records, updates, and role-aware access without spreadsheet chaos.",
    cover: "/images/smarthr-card.jpg",
    coverTone: "#111111",
    live: "https://smarthr-web.vercel.app/",
    github: "https://github.com/ShamikDas-Dev/SmartHR-Web",
    stack: ["HTML", "CSS", "JavaScript", "Firebase Auth", "Firestore"],
    highlights: [
      "Auth-backed employee management",
      "CRUD workflows for records",
      "Lightweight dashboard UX for operators",
    ],
  },
  {
    slug: "demencure",
    name: "DemenCure",
    status: "Deployed",
    categories: "Cognitive Training · Web App · Games",
    statement:
      "A cognitive training platform built around memory games, progress tracking, and a Firebase-backed experience.",
    summary:
      "DemenCure makes memory practice feel approachable. Short games, tracked progress, and a calm interface help users return day after day.",
    cover: "/images/demencure-card.jpg",
    coverTone: "#6D5CE7",
    live: "https://demencure.vercel.app/",
    github: "https://github.com/ShamikDas-Dev/DemenCure",
    stack: ["HTML", "CSS", "JavaScript", "Firebase", "Firestore"],
    highlights: [
      "Memory games designed for short sessions",
      "Progress tracking across visits",
      "Firebase-backed user experience",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
