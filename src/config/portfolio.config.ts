// ==========================================================
//  PORTFOLIO CONFIG — edit this file to update all content
// ==========================================================

export const PERSONAL = {
  name: "Sigireddy Viswesh",
  initials: "SV",
  title: "Product Engineer",
  taglines: [
    "Product Engineer",
    "Full Stack Developer",
    "Backend Architecture",
    "Open Source Builder",
    "AI Agent Developer",
  ],
  bio: [
    "I'm Sigireddy Viswesh, a full-stack product engineer with a strong focus on backend systems, serverless infrastructure, and high-performance APIs.",
    "I engineer scalable backend platforms — handling multi-tenant auth, role-based access control (RBAC), onboarding flows, dynamic org configurations, and document microservices.",
    "I work fluently across Go, TypeScript, Python, and SQL — completely framework-agnostic and quick to pick up any tech stack or framework needed for the product.",
  ],
  profileImage: "/uploads/me.jpg",
  email: "sigireddyviswesh@gmail.com",
  github: "https://github.com/Viswesh934",
  linkedin: "https://www.linkedin.com/in/sigireddy-viswesh-564119221/",
  youtube: "https://www.youtube.com/@DataBots-d3j",
  location: "India",
} as const;

export const HERO_STATS = [
  { label: "Years Building", value: "1+" },
  { label: "Projects Shipped", value: "10+" },
  { label: "Users Served", value: "5k+", note: "HRMS scale" },
  { label: "npm Packages", value: "4+" },
] as const;

export const SKILLS = [
  // Languages
  { name: "JavaScript", category: "lang" },
  { name: "TypeScript", category: "lang" },
  { name: "Python", category: "lang" },
  { name: "Go", category: "lang" },
  // Frontend
  { name: "React.js", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Fastify", category: "backend" },
  { name: "FastAPI", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "tRPC", category: "backend" },
  { name: "REST APIs", category: "backend" },
  // DB
  { name: "PostgreSQL", category: "db" },
  { name: "MongoDB", category: "db" },
  { name: "DynamoDB", category: "db" },
  { name: "ClickHouse", category: "db" },
  // Cloud / DevOps
  { name: "AWS Lambda", category: "devops" },
  { name: "Serverless Framework", category: "devops" },
  { name: "Docker", category: "devops" },
  { name: "CI/CD", category: "devops" },
  { name: "GitHub Actions", category: "devops" },
  // AI / Agents
  { name: "PyTorch", category: "ai" },
  { name: "LlamaIndex", category: "ai" },
] as const;

export type ProjectCategory = "web" | "ai" | "enterprise" | "oss";

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  code?: string;
  live?: string;
  category: ProjectCategory;
  featured?: boolean;
  highlight?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "HRMS Platform",
    description:
      "Enterprise HRMS platform serving 5,000+ users. Owns auth, role-based access control (RBAC), employee onboarding flows, personal profile management, and config-based settings per organisation.",
    image: "/uploads/hrms.png",
    tags: [
      "Fastify",
      "PostgreSQL",
      "React",
      "Python",
      "AWS Lambda",
      "Serverless Framework",
      "RBAC",
      "PDF Generation",
    ],
    category: "enterprise",
    featured: true,
    highlight: "5,000+ users",
  },
  {
    id: 2,
    title: "Click-Rem",
    description:
      "Typed ClickHouse query builder for TypeScript. A thin, type-safe layer over ClickHouse — schema validation, aggregation helpers, SQL generation, and MergeTree engine support. Not an ORM.",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80",
    tags: ["TypeScript", "ClickHouse", "npm", "Analytics", "Type Safety"],
    code: "https://github.com/Viswesh934/Click-Rem",
    category: "oss",
    featured: true,
  },
  {
    id: 3,
    title: "Gotei",
    description:
      "Lightweight HTML → PDF rendering engine written in Go. Deterministic document layout without headless browsers — parses HTML, builds layout tree, renders directly to PDF via a simple HTTP API.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    tags: ["Go", "PDF", "HTML Rendering", "Docker", "HTTP API"],
    code: "https://github.com/Viswesh934/Gotei",
    category: "oss",
    featured: true,
  },
  {
    id: 4,
    title: "ENVI — Environmental Intelligence",
    description:
      "Fullstack app that turns environmental data (AQI, UV index, heat index, tree cover) into personalised, AI-powered insights and activity recommendations using Gemini.",
    image:
      "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=800&q=80",
    tags: ["Fastify", "DynamoDB", "React", "Gemini AI", "TypeScript"],
    code: "https://github.com/Viswesh934/ENVI",
    category: "ai",
    featured: false,
  },
  {
    id: 5,
    title: "PYRO — Predictive Maintenance",
    description:
      "Product maintenance prediction system with ML-based predictions, durability leaderboard, and email alerts for low-performing products.",
    image: "/uploads/Pyro.png",
    tags: ["Python", "ReactJS", "Machine Learning", "Email Alerts", "User Management"],
    code: "https://github.com/Viswesh934/PYRO",
    live: "https://pyro-chi.vercel.app/",
    category: "ai",
  },
];

export const FEATURED_PROJECT_IDS = [1, 2, 3];

// npm packages published
export interface NpmPackage {
  name: string;
  description: string;
  npmUrl: string;
  version?: string;
}

export const NPM_PACKAGES: NpmPackage[] = [
  {
    name: "click-rem",
    description: "Type-safe ClickHouse query builder for TypeScript analytics",
    npmUrl: "https://www.npmjs.com/~sigireddyviswesh",
  },
  {
    name: "croot",
    description: "Custom cron library with retries and scheduling utilities",
    npmUrl: "https://www.npmjs.com/~sigireddyviswesh",
  },
  {
    name: "piconv",
    description: "PDF and image processing library for Node.js",
    npmUrl: "https://www.npmjs.com/~sigireddyviswesh",
  },
  {
    name: "trafficjs",
    description: "System design calculator — estimate RPS, storage, cost & availability",
    npmUrl: "https://www.npmjs.com/~sigireddyviswesh",
  },
];

export interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  stack: string;
  points: string[];
  type: "work" | "fellowship";
}

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    company: "Wysbryx Technologies",
    role: "Product Engineer",
    duration: "Apr 2025 – Present",
    stack: "Fastify · PostgreSQL · React · AWS Lambda · Serverless · Python",
    type: "work",
    points: [
      "Architected and scaled HRMS backend services to serve 5,000+ users — owning auth, RBAC, onboarding flows, personal profiles, and dynamic org configurations.",
      "Engineered backend pipelines using Fastify, PostgreSQL, AWS Lambda, and Serverless Framework.",
      "Integrated Python-based PDF rendering microservices for automated HR document workflows.",
      "Handled end-to-end client requirements, system design, and devops setup.",
    ],
  },
  {
    id: 2,
    company: "Udacity",
    role: "Python & Machine Learning Nanodegree Scholar",
    duration: "Apr 2024 – Aug 2024",
    stack: "Python · PyTorch · Machine Learning · Data Processing",
    type: "fellowship",
    points: [
      "Completed two intensive Udacity Nanodegrees focused on advanced Python software development and Machine Learning.",
      "Built machine learning classification models and automated data processing scripts.",
    ],
  },
];

export const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Contact", path: "/contact" },
] as const;

// Single place for social links — used only in footer
export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com/Viswesh934", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/sigireddy-viswesh-564119221/",
    icon: "linkedin",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@DataBots-d3j",
    icon: "youtube",
  },
] as const;

export const CONTACT_INFO = {
  email: "sigireddyviswesh@gmail.com",
  headline: "Let me build with your team.",
  callToAction:
    "Open to full-time engineering roles, high-impact backend projects, and technical consulting.",
} as const;
