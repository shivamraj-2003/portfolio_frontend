// Single source of truth for the portfolio content.
// Resume figures come from Shivamraj_Resume.pdf. Project figures were counted from the
// source repos (non-generated .py/.ts/.tsx/.js/.jsx lines, route decorators, test files) and
// rounded; "~" marks a rounded count.

export const profile = {
  name: "Shivam Raj",
  role: "Full-stack developer",
  email: "rajshivam05012003@gmail.com",
  phone: "+91 6201672113",
  summary:
    "I build B2B SaaS platforms, ERPs and AI-assisted workflows with Next.js, React, TypeScript, FastAPI and PostgreSQL. Software Engineer at Revomo (USA) and freelance developer since 2022.",
  socials: [
    { label: "GitHub", href: "https://github.com/shivamraj-2003" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shivam-raj-b8a680230/" },
    { label: "Email", href: "mailto:rajshivam05012003@gmail.com" },
  ],
};

export const stats = [
  { value: "20+", label: "Products built", note: "SaaS, ERP, mobile, desktop" },
  { value: "~1,000", label: "API routes", note: "counted in the backend repos" },
  { value: "~500k", label: "Lines of code", note: "across the repos listed below" },
  { value: "4+", label: "Years building", note: "freelance since 2022, employed since 2025" },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Revomo (USA)",
    period: "Aug 2026 – Present",
    meta: "Remote · B2B SaaS",
    points: [
      "Building full-stack features for an AI-native B2B SaaS platform with Next.js, React, TypeScript, FastAPI and PostgreSQL.",
      "Shipped real-time updates over Server-Sent Events for notifications, job status and collaborative workflows.",
      "Built data-heavy screens on AG Grid Enterprise with server-side filtering, sorting and pagination.",
      "Integrated AWS Cognito and role-based access control for multi-workspace enterprise accounts.",
      "Wrote backend APIs and database integrations for pricing, data objects, alerts and workflow automation.",
    ],
    figures: [],
  },
  {
    role: "Software Engineer",
    company: "Remote Bricks",
    period: "Jan 2025 – Jul 2026",
    meta: "Remote · Web application",
    points: [
      "Engineered a scalable B2B SaaS platform with Single Sign-On through AWS Cognito for multi-workspace access.",
      "Built server-side event streaming for job and comment notifications.",
      "Designed nested filters with dynamic AND/OR logic for granular data exploration.",
      "Added server-side sorting, filtering, search and pagination for large datasets.",
      "Built an AWS Lambda alert module that moved real-time triggers off the main database.",
      "Designed a role-based permission system with custom roles for enterprise clients.",
      "Cut the frontend bundle with code-splitting, lazy loading and tree-shaking.",
      "Built a reusable library of 20+ TypeScript components used across teams.",
    ],
    figures: [
      ["60%", "less polling"],
      ["45%", "lower latency"],
      ["40%", "less DB load"],
      ["35%", "faster queries"],
      ["30%", "smaller bundle"],
      ["25%", "faster feature work"],
    ],
  },
  {
    role: "Freelance Full-Stack Developer",
    company: "Self-employed",
    period: "2022 – Present",
    meta: "Remote · Alongside full-time roles",
    points: [
      "Design, build and ship full-stack products for small-business clients: retail and hotel platforms, an HRMS with face-match attendance, offline desktop ERPs and workflow automation.",
      "Own each project end to end: requirements, database schema, FastAPI or Node back end, React or Next.js front end, mobile client where needed, and deployment.",
      "Automate lead collection and classification with scheduled scrapers and the Claude API.",
    ],
    figures: [
      ["20+", "products built"],
      ["~500k", "lines of code"],
      ["~1,000", "API routes"],
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Floww Delivery APIs",
    period: "Jul – Aug 2024 and Dec 2024 – Jan 2025",
    meta: "Remote · Two internships",
    points: [
      "Built the NETMOS logistics site for 1,000+ daily active users with a shared UI across pages.",
      "Digitised paper-based logistics workflows and added an E-KYC process that cut onboarding time by 30%.",
      "Debugged and tuned existing code during the second internship, improving efficiency by 15%.",
    ],
    figures: [
      ["30%", "faster onboarding"],
      ["1,000+", "daily users"],
    ],
    certificates: [
      { label: "Certificate 1", href: "/f1.png" },
      { label: "Certificate 2", href: "/f2.png" },
    ],
  },
  {
    role: "Salesforce Developer Intern",
    company: "Salesforce (virtual)",
    period: "Dec 2023 – Jan 2024",
    meta: "Remote",
    points: [
      "Built Salesforce solutions with Apex and Lightning components, flows and API integrations.",
      "Set up the development environment with VS Code and the Salesforce CLI, and tested and debugged the result.",
    ],
    figures: [],
    certificates: [{ label: "Certificate", href: "/sl.pdf" }],
  },
];

// kind: "work" shipped for a client or employer, "product" owned/offline product, "poc" proof of concept
export const projects = [
  {
    title: "Revomo",
    sub: "AI-native B2B SaaS platform",
    kind: "work",
    featured: true,
    url: "https://revomo.app/",
    blurb:
      "Business operations, workflow automation and client management in one product. I work across the Next.js front end and the FastAPI and PostgreSQL back end.",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "AG Grid", "AWS Cognito", "SSE"],
    figures: [["60%", "less polling"], ["45%", "lower latency"], ["40%", "less DB load"], ["20+", "shared components"]],
  },
  {
    title: "Multi-store retail ERP",
    sub: "Billing, inventory and sync for retail chains",
    kind: "freelance",
    featured: true,
    blurb:
      "Offline-capable point of sale with device sync, an approval engine, append-only stock ledgers and audit logging. Argon2id passwords, rotating refresh tokens with reuse detection, store scoping.",
    stack: ["FastAPI", "PostgreSQL", "Alembic", "React", "TypeScript"],
    figures: [["~94k", "lines of code"], ["406", "API routes"], ["39", "test files"], ["3", "delivery phases"]],
  },
  {
    title: "HRMS with face-match attendance",
    sub: "Web, mobile app and verification service",
    kind: "freelance",
    featured: true,
    blurb:
      "HR system with a mobile app, an admin web app and a separate face-match service. I profiled it with EXPLAIN ANALYZE and found the network, not the database, was the cost: query time 0.04 ms against a 200 ms round trip. Connection pooling removed a handshake of about 1.7 s from every request.",
    stack: ["FastAPI", "PostgreSQL", "Next.js", "React Native", "Docker", "Supabase"],
    figures: [["~37k", "lines of code"], ["197", "API routes"], ["0.04 ms", "query time"], ["1.7 s", "handshake removed"]],
  },
  {
    title: "Studio operations and lead automation",
    sub: "Six-phase agency automation system",
    kind: "freelance",
    featured: true,
    ai: true,
    blurb:
      "Lead ingestion with deduplication and provenance, permitted-source scrapers on a schedule, talent matching and a news radar where Claude classifies article excerpts. Background jobs run on Redis queues.",
    stack: ["FastAPI", "Playwright", "Redis / RQ", "Claude API", "SQLAlchemy"],
    figures: [["~22k", "lines of code"], ["151", "API routes"], ["34", "test files"], ["6", "phases shipped"]],
  },
  {
    title: "Hotel booking and platform console",
    sub: "Guest site, hotel admin and SaaS console",
    kind: "freelance",
    blurb:
      "A pnpm and Turborepo monorepo with three apps: the guest website with a multi-step booking flow, the hotel admin, and a separate console for plans, hotels and billing.",
    stack: ["React", "Vite", "Express", "Drizzle", "PostgreSQL", "TanStack Query", "Zustand"],
    figures: [["~124k", "lines of code"], ["3", "apps in the monorepo"], ["35", "test files"], ["75", "migration files"]],
  },
  {
    title: "Healthcare platform",
    sub: "Backend, web and mobile clients",
    kind: "freelance",
    blurb: "Patient-facing healthcare product with a backend, a web client and a mobile app, covered by an extensive test suite.",
    stack: ["PostgreSQL", "TypeScript", "React Native", "Web"],
    figures: [["~27k", "lines of code"], ["99", "test files"], ["35", "migration files"]],
  },
  {
    title: "On-demand rider marketplace",
    sub: "Customer app, rider app and admin dashboard",
    kind: "freelance",
    blurb:
      "One FastAPI service behind three clients. Row Level Security is enabled on all 19 Supabase tables so the public key cannot bypass the API. Redis handles caching.",
    stack: ["FastAPI", "Supabase", "Upstash Redis", "React", "Mapbox"],
    figures: [["~27k", "lines of code"], ["121", "API routes"], ["19", "RLS-protected tables"]],
  },
  {
    title: "Fintech sign-in and admin platform",
    sub: "Phase 1 of a longer roadmap",
    kind: "freelance",
    blurb:
      "Passwordless sign-up and sign-in with mobile and email one-time codes, an admin API with role permissions, and an audit trail. No payments or banking code by design.",
    stack: ["FastAPI", "PostgreSQL", "Alembic", "Next.js", "Expo"],
    figures: [["~25k", "lines of code"], ["41", "API routes"], ["43", "test files"]],
  },
  {
    title: "SMB operations platform",
    sub: "Modular monolith with a mobile app",
    kind: "freelance",
    blurb: "FastAPI and PostgreSQL 16 with Celery workers and beat, phone OTP with HS256 JWT, and an Expo mobile client. Self-hosted, no Docker needed.",
    stack: ["FastAPI", "PostgreSQL 16", "Celery", "Redis", "Expo"],
    figures: [["~11k", "lines of code"], ["71", "API routes"], ["5", "test files"]],
  },
  {
    title: "Offline desktop ERP suite",
    sub: "Pharmacy, jewellery, restaurant, electronics and retail",
    kind: "product",
    blurb:
      "Five Windows desktop products that run without a server or internet. Electron main process owns SQLite; every IPC call is zod-validated and permission-checked, money is integer minor units, and licence keys unlock each install.",
    stack: ["Electron", "React", "TypeScript", "SQLite", "zod"],
    figures: [["5", "products"], ["~60k", "lines of code"], ["20", "test files"]],
  },
  {
    title: "Event and media app",
    sub: "Express API, background worker and Expo client",
    kind: "freelance",
    blurb: "Express 5 API with Better Auth and Prisma, a background worker, Swagger docs and an Expo client.",
    stack: ["Express 5", "Prisma", "PostgreSQL", "Better Auth", "Expo"],
    figures: [["~29k", "lines of code"], ["25", "test files"], ["9", "migrations"]],
  },
  {
    title: "Multi-faith media platform",
    sub: "Proof of concept for client demos",
    kind: "poc",
    blurb: "Short-video feed, podcasts, comments, direct messages and moderation across a FastAPI API, a Next.js 15 web app and an Expo client. A demo, not a delivered product.",
    stack: ["FastAPI", "SQLAlchemy", "Alembic", "Next.js 15", "Expo"],
    figures: [["~35k", "lines of code"], ["3", "apps on one API"]],
  },
  {
    title: "Creative studio website",
    sub: "Company portfolio site",
    kind: "product",
    featured: true,
    blurb:
      "A studio portfolio site: a Three.js hero and GSAP scroll motion with device-tiered 3D quality, reduced-motion support, route-level code splitting and GA4 events.",
    stack: ["React 18", "TypeScript", "Three.js", "GSAP", "Tailwind", "Vite"],
    figures: [["~5.9k", "lines of code"], ["59", "source files"]],
  },
  {
    title: "Property management dashboard",
    sub: "Admin, tenant and owner roles",
    kind: "work",
    url: "https://erp.dxnorion.com/",
    blurb: "Analytics dashboards, JWT sessions, CSV bulk upload and a FastAPI and PostgreSQL back end.",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Chart.js"],
    figures: [["50%", "better visibility"], ["65%", "less manual entry"], ["<100 ms", "API response"]],
  },
  {
    title: "NETMOS logistics platform",
    sub: "Delivery management",
    kind: "work",
    url: "https://netmos.in/",
    blurb: "Digitised paper delivery workflows, live shipment tracking and OTP-based E-KYC.",
    stack: ["React", "FastAPI", "PostgreSQL", "Redis"],
    figures: [["1,000+", "daily users"], ["30%", "faster onboarding"]],
  },
  {
    title: "Task management system",
    sub: "Personal project",
    kind: "product",
    blurb: "JWT sessions in HTTP-only cookies, a Kanban board, automated overdue detection and an analytics view, deployed on Vercel.",
    stack: ["FastAPI", "MongoDB Atlas", "React", "Vercel"],
    figures: [["99.9%", "uptime"], ["<200 ms", "average API time"], ["40%", "productivity gain"]],
  },
  { title: "Ecological Society LMS", sub: "Learning management", kind: "work", url: "https://lms.theecologicalsociety.org/", blurb: "Course delivery, enrolment and progress tracking.", stack: ["React", "FastAPI"], figures: [] },
  { title: "JMD Medico", sub: "Healthcare e-commerce", kind: "work", url: "https://jmdmedico.com/", blurb: "Catalogue, checkout and order tracking for medical products.", stack: ["React", "Node.js"], figures: [] },
  { title: "OpsTicket", sub: "Ticket management", kind: "work", url: "https://opsticket.com/", blurb: "Issue tracking, agent assignment and SLA monitoring.", stack: ["React", "FastAPI"], figures: [] },
  { title: "JSON Schema form generator", sub: "Developer tool", kind: "product", url: "https://dynamicformzigment.netlify.app/", blurb: "Renders validated forms from a JSON schema.", stack: ["React", "JSON Schema"], figures: [] },
];

export const skillGroups = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Tailwind CSS", "Material UI", "AG Grid"] },
  { label: "Backend", items: ["FastAPI", "Python", "Node.js", "Express", "REST APIs", "Celery", "Redis"] },
  { label: "Data", items: ["PostgreSQL", "MongoDB", "SQLite", "Alembic", "Prisma", "Drizzle"] },
  { label: "Cloud and tools", items: ["AWS Cognito", "AWS Lambda", "AWS S3", "Docker", "Vercel", "Netlify", "Git", "Postman"] },
  { label: "AI and automation", items: ["Claude API", "LLM agent workflows", "Playwright scrapers"] },
];

export const certificates = [
  { title: "Web development bootcamp", issuer: "Udemy", date: "Sep 2022", file: "p6" },
  { title: "C++ essentials", issuer: "Cisco", date: "Dec 2022", file: "p2" },
  { title: "Python for Everybody", issuer: "Cisco Networking Academy", date: "Mar 2023", file: "p3" },
  { title: "Soft skills development", issuer: "NPTEL, IIT Kharagpur", date: "Sep 2023", file: "p5" },
  { title: "Hacktoberfest", issuer: "Hacktoberfest", date: "Oct 2023", file: "p4" },
  { title: "Cybersecurity fundamentals", issuer: "Cisco", date: "Jun 2024", file: "p1" },
];

export const achievements = [
  { value: "Top 1,000", text: "CodeChef contest rank, 500+ problems solved across platforms" },
  { value: "4+", text: "merged pull requests during Hacktoberfest, plus GSSoC'24" },
  { value: "2022", text: "Smart India Hackathon winner" },
  { value: "2023", text: "Google Cloud bootcamp, organised by Google and GeeksforGeeks" },
];

export const education = {
  school: "Bhagalpur College of Engineering, Bhagalpur",
  degree: "B.Tech, Electronics and Communication Engineering",
  years: "2021 – 2025",
  score: "7.9 / 10 CGPA",
};
