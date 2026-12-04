export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  bullets: string[];
}

export interface SkillCategory {
  index: string;
  title: string;
  items: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  year: string;
  url: string;
  displayUrl: string;
  image?: string;
  ctaLabel?: string;
  extraLinks?: ProjectLink[];
  description: string;
  bullets: string[];
  tags: string[];
  accentLabel: string;
  metricBadge: string;
  visualType: "admos" | "umeafx" | "oddsiq" | "warabio" | "media" | "umeafcn";
}

export interface PrincipleItem {
  index: string;
  title: string;
  body: string;
}

export const PROFILE = {
  navWordmark: "Michael Odoemenam",
  footerWordmark: "Umea Labs",
  fullName: "Michael Udochukwu Odoemenam",
  eyebrow: "MICHAEL UDOCHUKWU ODOEMENAM",
  availability: "AVAILABLE FOR ENGINEERING ROLES & CONTRACTS",
  currentlyLabel: "PREVIOUSLY",
  currentlyValue: "CTO at Admos Place & Building UmeaFX",
  location: "Abuja, FCT, Nigeria",
  email: "michaeludochukwu99@gmail.com",
  whatsappUrl: "https://wa.me/2349039559897",
  phone: "+234 903 955 9897",
  portfolioUrl: "https://umeaclinton.vercel.app",
  github: "https://github.com/umeaclinton",
  linkedin: "https://linkedin.com/in/umeaclinton",
  scholar: "https://scholar.google.com/citations?user=suT1mg4AAAAJ",
  scholarId: "suT1mg4AAAAJ",
  zenodo: "https://doi.org/10.5281/zenodo.23285202",
  zenodoRecord: "Record 23285202 | DOI: 10.5281/zenodo.23285202",
  hackenproof: "https://hackenproof.com/hackers/michaeludochukwu99",
  subheadline:
    "I build full-stack web platforms, quantitative trading systems, and automated pipelines that hold up in production.",
  stats: [
    { value: "10K+", label: "Platform users served" },
    { value: "4+", label: "Years shipping systems" },
    { value: "3+", label: "Production stacks" },
    { value: "40", label: "Indexed research records" },
  ],
  marqueeItems: [
    "Full-Stack Engineering",
    "Quantitative Systems (MQL5)",
    "AI & Media Automation",
    "Real-Time WebSockets",
    "Security & Bug Bounty",
    "Health-Tech & Data",
  ],
};

export const ABOUT = {
  paragraphs: [
    "I am an Abuja-based software engineer and graduate from the University of Ibadan, Oyo State, Nigeria. My work covers commercial web platforms, algorithmic trading tools, and automated data pipelines.",
    "Over the last four years, I have led engineering delivery as CTO at Admos Place, built multi-desk MQL5 Expert Advisors and a 100ms MT5 trade copier under UmeaFX, shipped a FastAPI analytics engine with an 18-tool MCP server for ODDSIQ, and published an open-access pathogen archive on Zenodo and Google Scholar.",
    "I prefer direct architecture, clean state management, and systems that work reliably without manual babysitting.",
  ],
  metaGrid: [
    { label: "FOCUS", value: "Full-stack, Quant & Automation" },
    { label: "TRACK RECORD", value: "Production apps & 10K+ users" },
    { label: "EDUCATION", value: "B.Sc., University of Ibadan (2025)" },
    { label: "OPEN TO", value: "Full-time, Remote & Contracts" },
  ],
  capabilities: [
    {
      index: "01",
      title: "Full-Stack Web Platforms",
      description:
        "Next.js, TypeScript, Node.js, and PostgreSQL/Prisma applications with real-time Socket.io tracking, role-based access, and Paystack payments.",
    },
    {
      index: "02",
      title: "Quantitative Trading Systems",
      description:
        "MQL5 Expert Advisors, PineScript indicators, Python backtesting engines, and 100ms multi-account MetaTrader 5 trade copiers.",
    },
    {
      index: "03",
      title: "Automated Media & Data Pipelines",
      description:
        "Python pipelines connecting Gemini, ElevenLabs, Whisper, FFmpeg, Playwright, and YouTube/Buffer APIs for scheduled multi-platform output.",
    },
    {
      index: "04",
      title: "Security & Data Analytics",
      description:
        "Access-control and business-logic security testing (BOLA/IDOR, BFLA), FastAPI backends, and Microsoft Power BI reporting.",
    },
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: "01",
    role: "Web Platform and Systems Coordinator / CTO",
    company: "Admos Place",
    location: "Remote (Contract)",
    period: "June 2026 to November 2026",
    type: "CONTRACT",
    summary:
      "Led a cross-functional team of designers and developers to build and launch a 3-app commercial food ordering, Google Routes geofencing, and real-time dispatch platform.",
    bullets: [
      "Directed the architecture and deployment of the customer web app, admin/rider portal, and Express/Prisma backend (admosplace.com).",
      "Implemented integer Kobo payment ledgers with Paystack, 4-digit delivery PIN verification, and Socket.io live order tracking.",
      "Oversaw system integrations, digital menu assets, and weekly operational analytics for management review.",
    ],
  },
  {
    index: "02",
    role: "Founder and Quantitative Systems Developer",
    company: "UmeaFX / Umea Labs",
    location: "Abuja, Nigeria",
    period: "2025 to Present",
    type: "FOUNDER",
    summary:
      "Built multi-desk MQL5 Expert Advisors, a 100ms Python MetaTrader 5 trade copier, historical backtesting pipelines, and a Next.js + Supabase client portal.",
    bullets: [
      "Engineered UmeaLabs_VOL10_QuadDesk_EA (v2.60) in MQL5 with daily risk caps, break-even automation, and partial profit taking.",
      "Built a 100ms Python MT5 copier syncing trades from master to subscriber accounts with cloud client management.",
      "Shipped the Next.js 14 and Supabase client portal (umeafx.vercel.app) with Paystack and crypto subscription billing.",
    ],
  },
  {
    index: "03",
    role: "Web Platform and Communications Administrator",
    company: "UMEAFCN Hub",
    location: "Remote",
    period: "2024 to 2026",
    type: "LEAD",
    summary:
      "Administered an opportunity database and web platform serving over 10,000 active users with automated Telegram Bot and X/Twitter distribution.",
    bullets: [
      "Maintained the web platform, structured opportunity database, and public search indexing for 10,000+ active users.",
      "Built automated broadcast workflows using Telegram Bot and Twitter APIs for verified opportunity updates.",
      "Monitored traffic, user inquiries, and digital records across publishing channels.",
    ],
  },
  {
    index: "04",
    role: "Lead Author and Web Systems Architect",
    company: "WaraBio-Surveillance Open-Access Archive",
    location: "University of Ibadan / Remote",
    period: "2024 to 2026",
    type: "RESEARCH",
    summary:
      "Created an open-access pathogen surveillance web archive cataloging 40 scientific records, archived via Zenodo DOI and indexed on Google Scholar.",
    bullets: [
      "Developed the public data platform (wara-pathogen-surveillance.vercel.app) cataloging 40 structured scientific records.",
      "Published supporting research documentation on Zenodo (Record 23285202) and Google Scholar.",
    ],
  },
  {
    index: "05",
    role: "Digital Content and Operations Specialist",
    company: "Dev-Oma Media Concepts",
    location: "Abuja, Nigeria (Hybrid)",
    period: "2023 to 2024",
    type: "FULL TIME",
    summary:
      "Handled multimedia production, client proposals, press releases, visual branding, and client web maintenance in Abuja.",
    bullets: [
      "Produced graphic design, video editing, formal press releases, and client proposals for corporate and institutional projects.",
      "Maintained client web pages for content accuracy, mobile responsiveness, and timely updates.",
    ],
  },
];

export const APPROACH_STEPS = [
  {
    index: "01",
    title: "Define the constraints first",
    description:
      "Before writing code, I map the edge cases, financial or data invariants, and operational bottlenecks, from integer Kobo rounding to 100ms trade-sync latency.",
  },
  {
    index: "02",
    title: "Build for strict reliability",
    description:
      "Clear database schemas, server-side validation, role-based boundaries, and automated CI checks so production stays predictable.",
  },
  {
    index: "03",
    title: "Automate repetitive work",
    description:
      "Once a workflow works, I turn manual steps into deterministic scripts, scheduled jobs, or background pipelines.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "Python 3.11+", "MQL5", "PineScript v5", "SQL"],
  },
  {
    index: "02",
    title: "Frontend and UI",
    items: ["Next.js 14 (App Router)", "React 18/19", "Tailwind CSS", "Framer Motion", "Vite", "Zustand", "TanStack Query"],
  },
  {
    index: "03",
    title: "Backend and APIs",
    items: ["Node.js", "Express", "FastAPI", "Socket.io", "Prisma ORM", "SQLAlchemy 2.0", "MCP SDK", "REST & Webhooks"],
  },
  {
    index: "04",
    title: "Databases and Infra",
    items: ["PostgreSQL", "Supabase", "Redis (Upstash)", "Vercel", "Railway", "GitHub Actions CI/CD", "Docker"],
  },
  {
    index: "05",
    title: "Quant and Data",
    items: ["MetaTrader 5 API", "Pandas", "NumPy", "Dixon-Coles Modeling", "Microsoft Power BI", "Excel Analytics"],
  },
  {
    index: "06",
    title: "AI and Automation",
    items: ["Google Gemini API", "OpenAI Whisper", "ElevenLabs", "Playwright", "FFmpeg", "YouTube Data API v3", "Buffer GraphQL"],
  },
  {
    index: "07",
    title: "Payments and Geo",
    items: ["Paystack (Kobo/Webhooks)", "Crypto Webhooks", "Google Maps & Routes API", "Resend & Brevo"],
  },
  {
    index: "08",
    title: "Security and Quality",
    items: ["BOLA / IDOR", "BFLA / AuthZ", "Business Logic Audits", "Burp Suite", "Zod", "Argon2", "Jest & Pytest"],
  },
  {
    index: "09",
    title: "Science and Research",
    items: ["B.Sc. Sciences", "Pathogen Surveillance", "Zenodo / Open Science", "Technical Documentation"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "admos-place",
    title: "Admos Place Platform",
    role: "CTO & Lead Engineer",
    year: "2026",
    url: "https://admosplace.com",
    displayUrl: "admosplace.com",
    image: "/images/projects/admos-place.webp",
    description:
      "3-app production food ordering and kitchen operations platform: Next.js storefront, RBAC admin/rider portal, and Express/Prisma/Socket.io backend with Paystack and Google Routes geofencing.",
    bullets: [
      "Directed the design, development, and launch of the commercial restaurant ordering web platform.",
      "Engineered responsive customer interfaces, Socket.io order tracking, and Paystack Kobo payment flows.",
    ],
    tags: ["Next.js 14", "TypeScript", "Express", "Prisma", "Socket.io", "Paystack"],
    accentLabel: "3-APP PRODUCTION MONOREPO",
    metricBadge: "22km Geofence | Kobo Ledger",
    visualType: "admos",
  },
  {
    id: "umeafx",
    title: "UmeaFX Quant Ecosystem",
    role: "Founder & Quant Dev",
    year: "2026",
    url: "https://umeafx.vercel.app",
    displayUrl: "umeafx.vercel.app",
    image: "/images/projects/umeafx.webp",
    description:
      "Multi-desk MQL5 Expert Advisors (QuadDesk v2.60), a 100ms Python MT5 master-to-client trade copier, historical backtesters, and a Next.js + Supabase SaaS portal.",
    bullets: [
      "Built compiled MQL5 Expert Advisors and a 100ms Python MetaTrader 5 trade copier.",
      "Shipped the client subscription portal with Supabase auth and Paystack/crypto webhooks.",
    ],
    tags: ["MQL5", "Python", "MetaTrader 5", "Next.js 14", "Supabase", "Paystack"],
    accentLabel: "ALGORITHMIC INFRASTRUCTURE",
    metricBadge: "100ms Copier | 3-Desk EA",
    visualType: "umeafx",
  },
  {
    id: "oddsiq",
    title: "ODDSIQ Intelligence",
    role: "Backend & AI Architect",
    year: "2026",
    url: "https://oddsiq-ashy.vercel.app",
    displayUrl: "oddsiq-ashy.vercel.app",
    image: "/images/projects/oddsiq.webp",
    description:
      "Sports +EV discrepancy terminal combining Dixon-Coles, corner, and card friction models with GDELT 2.0 news ingestion, an 18-tool MCP server, and async PostgreSQL queues.",
    bullets: [
      "Built a FastAPI + asyncpg backend with atomic PostgreSQL news queues and 48/48 passing pytest tests.",
      "Implemented an 18-tool MCP server for structured fixture, odds, and prediction queries.",
    ],
    tags: ["FastAPI", "Python", "PostgreSQL", "MCP SDK", "Redis", "Pytest"],
    accentLabel: "QUANT + MCP ANALYTICS",
    metricBadge: "48/48 Tests | 18 MCP Tools",
    visualType: "oddsiq",
  },
  {
    id: "warabio",
    title: "WaraBio-Surveillance",
    role: "Lead Author & Architect",
    year: "2025 to 2026",
    url: "https://wara-pathogen-surveillance.vercel.app",
    displayUrl: "wara-pathogen-surveillance.vercel.app",
    image: "/images/projects/warabio.webp",
    description:
      "Open-access pathogen surveillance research archive cataloging 40 structured scientific records, connecting microbiology domain work with clean web architecture.",
    bullets: [
      "Developed an open-access public data platform cataloging 40 detailed scientific records.",
      "Authored research documentation indexed on Google Scholar and Zenodo (Record 23285202).",
    ],
    tags: ["Open Science", "Zenodo DOI", "Google Scholar", "Next.js", "Research"],
    accentLabel: "BIOINFORMATICS & RESEARCH",
    metricBadge: "40 Records | Zenodo Indexed",
    visualType: "warabio",
  },
  {
    id: "bcc-stateside",
    title: "Bio Crystal Clear & Stateside",
    role: "Pipeline Architect",
    year: "2026",
    url: "https://www.youtube.com/@BioCrystalClear",
    displayUrl: "youtube.com/@BioCrystalClear",
    image: "/images/projects/biocrystalclear.webp",
    ctaLabel: "VIEW CHANNEL",
    extraLinks: [
      { label: "YouTube", url: "https://www.youtube.com/@BioCrystalClear" },
      { label: "TikTok", url: "https://www.tiktok.com/@bio.crystal.clear" },
      { label: "Instagram", url: "https://www.instagram.com/biocrystalclear" },
    ],
    description:
      "Automated 3D medical CGI and documentary video essay pipelines using 32 Playwright Edge profiles, a 33-key ElevenLabs pool, Whisper word-level subtitles, and FFmpeg mastering.",
    bullets: [
      "Orchestrated multi-profile browser automation, voice synthesis, and automated FFmpeg rendering.",
      "Connected YouTube Data API v3 and Buffer GraphQL for scheduled publishing across YouTube (@BioCrystalClear), TikTok (@bio.crystal.clear), and Instagram (biocrystalclear).",
    ],
    tags: ["Python", "Playwright", "Gemini", "Whisper", "FFmpeg", "YouTube API"],
    accentLabel: "AUTOMATED MEDIA ENGINE",
    metricBadge: "32 Profiles | Multi-Platform",
    visualType: "media",
  },
  {
    id: "umeafcn-hub",
    title: "UMEAFCN Hub",
    role: "Platform & Comms Admin",
    year: "2024 to 2026",
    url: "https://umeafcnhub.online",
    displayUrl: "umeafcnhub.online",
    description:
      "Opportunity discovery portal and automated broadcast system serving over 10,000 active users with Telegram Bot and X/Twitter API integration.",
    bullets: [
      "Built and maintained a high-traffic portal organizing scholarships, fellowships, and vacancies.",
      "Integrated automated social publishing workflows for instant public distribution.",
    ],
    tags: ["Web Platform", "Telegram API", "Twitter API", "Automation", "Scale"],
    accentLabel: "COMMUNITY & DISTRIBUTION",
    metricBadge: "10,000+ Active Users",
    visualType: "umeafcn",
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: "01",
    title: "Invariants before interfaces.",
    body: "Money in integer Kobo, atomic queue claims, and strict server-side validation come first. Good UI only matters when the underlying state is solid.",
  },
  {
    index: "02",
    title: "Automate the repetitive.",
    body: "If a workflow runs more than twice, from trade copying to video mastering to deployment, turn it into a deterministic script or pipeline.",
  },
  {
    index: "03",
    title: "Write decisions down.",
    body: "Engineering journals, post-mortems, and production rules belong in documentation so teams never repeat solved mistakes.",
  },
  {
    index: "04",
    title: "Think like an attacker.",
    body: "Building full-stack apps and auditing BOLA or business-logic flaws reinforce each other. Every endpoint should assume untrusted input.",
  },
];

export const RESUME_COMPETENCIES = [
  {
    title: "Full-Stack Web Engineering",
    detail: "Next.js 14 (App Router), React 18/19, TypeScript, Node.js, Express, Tailwind CSS, Zustand, TanStack Query, and responsive UI systems.",
  },
  {
    title: "Backend, Databases and Real-Time Systems",
    detail: "PostgreSQL, Supabase, Prisma ORM, SQLAlchemy 2.0, FastAPI, Socket.io, Redis (Upstash), and REST/Webhook architectures.",
  },
  {
    title: "Quantitative Systems and Algorithmic Trading",
    detail: "MQL5 Expert Advisors, PineScript v5, Python MetaTrader 5 API, Pandas, NumPy, event-driven backtesting, and 100ms trade copiers.",
  },
  {
    title: "AI, Media Automation and APIs",
    detail: "Google Gemini API, OpenAI Whisper, ElevenLabs, Playwright browser automation, FFmpeg, YouTube Data API v3, and Buffer GraphQL.",
  },
  {
    title: "Data Analytics, Payments and Security",
    detail: "Microsoft Power BI (Certified), advanced Excel, Paystack (Kobo ledgers & webhooks), Google Maps/Routes API, and BOLA/BFLA security testing.",
  },
  {
    title: "Languages",
    detail: "English (Fluent, Native Professional Proficiency), Bahasa Indonesia (Beginner, active study).",
  },
];
