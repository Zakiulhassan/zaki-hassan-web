export const profile = {
  name: "Zaki Hassan",
  role: "Software Engineer",
  tagline: "Building thoughtful, high-craft software.",
  bio: "Replace this with a short editorial bio — who you are, what you build, and the perspective you bring to it.",
  location: "Somewhere, Earth",
  email: "you@example.com",
  resumeUrl: "#",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/" },
  { label: "LinkedIn", href: "https://linkedin.com/" },
  { label: "X / Twitter", href: "https://x.com/" },
];

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: string;
  description: string;
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    year: "2026",
    category: "Web Platform",
    description:
      "Placeholder project description. Swap in a real case study once you share the details.",
    tags: ["Next.js", "TypeScript"],
    href: "#",
  },
  {
    slug: "project-two",
    title: "Project Two",
    year: "2025",
    category: "Product Design",
    description:
      "Placeholder project description. Swap in a real case study once you share the details.",
    tags: ["React", "Design Systems"],
    href: "#",
  },
  {
    slug: "project-three",
    title: "Project Three",
    year: "2025",
    category: "Systems",
    description:
      "Placeholder project description. Swap in a real case study once you share the details.",
    tags: ["Node.js", "Infrastructure"],
    href: "#",
  },
];

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "System Design",
  "UI Engineering",
];
