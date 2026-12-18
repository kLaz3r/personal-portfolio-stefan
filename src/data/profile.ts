export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://stefannasturas.vercel.app";

export const profile = {
  name: "Stefan Nasturas",
  role: "Full-Stack Developer",
  location: "Bacău, Romania",
  email: "klazer220033@gmail.com",
  siteUrl: SITE_URL,
  links: {
    github: "https://github.com/kLaz3r",
    linkedin: "https://www.linkedin.com/in/stefan-nasturas/",
    resume: "/resume",
  },
  hero: {
    greeting: "Hi, I'm Stefan Nasturas.",
    roleLine: "Full-Stack Developer",
    highlight: "From database to interface.",
    description:
      "I build full-stack web applications with Next.js, TypeScript, PostgreSQL, and modern cloud tooling — from data modeling and authenticated APIs to accessible, responsive interfaces.",
  },
  about: {
    intro:
      "I'm Stefan Nasturas, a full-stack developer from Bacău, Romania. I recently completed my Computer Science degree and build web applications end to end — relational data models and APIs on the server, clear and accessible interfaces in the browser.",
    body: [
      "My path into software started with Linux and self-taught web development in high school, then grew into a focus on product engineering: authentication, data integrity, real-time collaboration, and the details that make an application dependable. I like work where the frontend, API, and database have to agree with each other.",
      "Before focusing on software, I spent two years in graphic design and desktop publishing. That background still shapes how I approach interface work — typography, hierarchy, and the people using what I build.",
    ],
    principles: [
      "Model the data first; let the UI follow the domain.",
      "Prefer typed boundaries and validation over implicit assumptions.",
      "Test the flows that would be expensive to get wrong.",
      "Keep interfaces readable, keyboard-accessible, and fast.",
    ],
  },
  skills: [
    {
      title: "Frontend & interfaces",
      icon: "monitor",
      items: [
        "React 18 / 19",
        "Next.js App Router",
        "TypeScript (strict)",
        "Tailwind CSS v4",
        "React-Konva",
        "Zustand",
        "Motion",
        "Radix UI / shadcn-style components",
        "MediaPipe Tasks Vision",
        "Web Workers / OffscreenCanvas",
        "HTML5 Canvas",
      ],
    },
    {
      title: "Backend & APIs",
      icon: "server",
      items: [
        "Node.js",
        "Next.js Route Handlers",
        "REST API design",
        "Better Auth",
        "Zod validation",
        "Yjs + Hocuspocus (real-time sync)",
        "Cookie sessions & CSRF checks",
        "Database-backed rate limiting",
      ],
    },
    {
      title: "Data & storage",
      icon: "database",
      items: [
        "PostgreSQL",
        "Drizzle ORM",
        "Neon",
        "Vercel Blob",
        "IndexedDB",
        "localStorage",
        "Relational schema design",
      ],
    },
    {
      title: "Testing & quality",
      icon: "test",
      items: [
        "Vitest",
        "React Testing Library",
        "Playwright",
        "ESLint",
        "Prettier",
        "GitHub Actions CI",
        "Manual accessibility & responsive checks",
      ],
    },
    {
      title: "DevOps & tooling",
      icon: "cloud",
      items: [
        "Vercel",
        "Docker",
        "pnpm workspaces / monorepos",
        "Git",
        "Linux",
        "Environment validation",
      ],
    },
    {
      title: "Foundations",
      icon: "terminal",
      items: [
        "C / C++",
        "SQL",
        "Data structures & algorithms",
        "Object-oriented programming",
        "Responsive HTML & CSS",
      ],
    },
  ],
  experience: [
    {
      role: "Independent Software Projects",
      organisation: "Self-directed · Public repositories on GitHub",
      period: "2023 – Present",
      bullets: [
        "Designed and shipped full-stack applications end to end: PostgreSQL schemas with Drizzle ORM, authenticated REST APIs, real-time collaboration, and responsive React interfaces.",
        "Built Forma, a collaborative infinite canvas with Yjs/Hocuspocus, a Next.js 16 monorepo, offline caching, and version history; built Nuvtra, a social platform spanning 19 database tables and 55 API route handlers.",
        "Added automated checks with Vitest, React Testing Library, and Playwright, and set up CI workflows; documented architecture decisions and trade-offs in repository docs.",
        "Used strict TypeScript across projects and deployed on Vercel with managed PostgreSQL and blob storage.",
      ],
    },
    {
      role: "Graphic Design & Desktop Publishing",
      organisation: "Two years · Print and brand design",
      period: "2 years",
      bullets: [
        "Produced print-ready marketing and packaging materials — product catalogs, labels, rollups, billboards, banners, and calendars — for retail and food brands.",
        "Owned layout, typography, and prepress details using Adobe Photoshop, Illustrator, InDesign, and CorelDRAW, taking work from concept to print-ready files.",
        "Developed a strong eye for hierarchy, legibility, and visual systems that carries directly into frontend and interface work.",
      ],
    },
  ],
  education: [
    {
      credential: "Computer Science (BSc)",
      institution: "Vasile Alecsandri University of Bacău",
      period: "2022 – 2026",
      details:
        "Coursework included data structures and algorithms in C/C++, object-oriented programming, and database management with SQL.",
    },
    {
      credential: "Accounting Technician",
      institution: 'Colegiul Economic "Ion Ghica" Bacău',
      period: "2018 – 2022",
      details:
        "Secondary education in economics, accounting, and management.",
    },
  ],
  languages: [
    { name: "Romanian", level: "Native" },
    { name: "English", level: "Full professional proficiency" },
  ],
} as const;

export type Profile = typeof profile;
