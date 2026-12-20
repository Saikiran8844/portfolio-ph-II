import { PUBLIC_TITLE, RESUME_URL } from "@/lib/constants";

export interface CaseStudyScreenshot {
  caption: string;
  src?: string;
  alt: string;
}

export interface PersonalWork {
  id: string;
  slug: string;
  title: string;
  displayName: string;
  subtitle: string;
  category:
  | "Full-Stack"
  | "Generative AI"
  | "Creative Tech"
  | "Systems"
  | "Developer Tools"
  | "BackEnd";
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  gradient: string;
  accentColor: string;
  // Case study fields (/projects/[slug])
  problem: string;
  role: string;
  approach: string[];
  /** Only add verified claim IDs from src/data/claims.ts here. */
  verifiedClaimIds: string[];
  screenshots: CaseStudyScreenshot[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
  iconName: string;
}

export const PERSONAL_DATA = {
  name: "Saikiran Nannapaneni",
  role: PUBLIC_TITLE,
  tagline:
    "Backend microservices, Shopify storefronts, and AI tooling built for production reliability.",
  about:
    "I am a Software Engineer II at Thales DIS India PVT Limited in New Delhi (Apr 2023 – Present), specializing in Java/Spring Boot microservices, enterprise SSO/security (OAuth 2.0, SAML 2.0, Okta, Keycloak, Active Directory), cloud-native deployments (Docker, Kubernetes, GKE, AWS, GCP), and Generative AI engineering. I also partner independently with founders and teams on custom Shopify storefronts, full-stack web apps, and MCP/AI tooling.",
  education:
    "B.Tech, Electronics and Communication Engineering — SR Gudlavalleru Engineering College, Gudlavalleru, India (2018 – 2022) · GPA: 8.61/10",
  educationHighlights: [
    "Runner-up, National-Level Circuit Design Competition (SAE India)",
    "Peer Mentor guiding juniors in academics, projects, and technical growth",
    "Led department body ECESAT, coordinating engineering initiatives and events",
  ],
  languages: [
    { name: "Telugu", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Professional" },
    { name: "German", level: "Beginner" },
  ],
  location: "New Delhi, IN",
  timezone: "IST (UTC+5:30)",
  availability: "Open for roles & client projects",
  email: "sai8844n@gmail.com",
  phone: "+91 75697 67364",
  socials: {
    github: "https://github.com/Saikiran8844",
    linkedin: "https://linkedin.com/in/nannapaneni-saikiran",
    email: "mailto:sai8844n@gmail.com",
    resume: RESUME_URL,
  },

  works: [
    {
      id: "vercel-extension",
      slug: "vercel-extension",
      title: "Vercel Extension",
      displayName: "Vercel Extension",
      subtitle: "VS Code Extension for Vercel Management & Observability",
      category: "Developer Tools",
      description:
        "Visual Studio Code extension bringing Vercel deployment management, runtime log inspection, and environment variable syncing directly into the editor.",
      highlights: [
        "Integrated VS Code sidebar for triggering preview/production deployments and inspecting status",
        "Runtime log streaming and bi-directional .env.local synchronization",
        "Configuration drift checks comparing local project settings against remote Vercel environments",
      ],
      techStack: [
        "TypeScript",
        "VS Code Extension API",
        "Vercel REST API",
        "Node.js",
        "esbuild",
      ],
      githubUrl: "https://github.com/Saikiran8844/vercel-extension",
      liveUrl:
        "https://marketplace.visualstudio.com/items?itemName=saikiran-n.vercel",
      imageUrl: "/brands/vercel-icon.png",
      gradient: "from-blue-600/20 via-sky-500/10 to-transparent",
      accentColor: "#0070f3",
      problem:
        "Developers constantly switch between VS Code and the Vercel dashboard to check build status, tail runtime logs, and keep local environment variables aligned with remote environments.",
      role: "Solo author — design, implementation, packaging, and VS Code Marketplace publishing.",
      approach: [
        "Wrapped Vercel REST API endpoints in a typed TypeScript client with clean error handling and token storage via VS Code SecretStorage.",
        "Built tree-view providers and webview panels for deployments, projects, and live runtime logs.",
        "Added .env sync and drift comparison commands so configuration mismatches surface inside the editor.",
      ],
      verifiedClaimIds: [],
      screenshots: [
        {
          caption: "Deployment dashboard sidebar inside VS Code (TODO: add real screenshot)",
          alt: "Placeholder slot for Vercel Extension deployment dashboard screenshot",
        },
        {
          caption: "Runtime logs and environment variable sync view (TODO: add real screenshot)",
          alt: "Placeholder slot for Vercel Extension logs and env sync screenshot",
        },
      ],
    },
    {
      id: "carrotkart-live",
      slug: "carrotkart-live",
      title: "Carrotkart",
      displayName: "Carrotkart",
      subtitle: "Production Shopify E-Commerce Storefront",
      category: "Full-Stack",
      description:
        "Online retail storefront built for CarrotKart with custom Shopify Liquid templates, streamlined cart and checkout flows, catalog filtering, and mobile performance work.",
      highlights: [
        "Custom Shopify Liquid theme tailored to CarrotKart's brand and mobile catalog browsing",
        "Streamlined cart drawer, variant selection, and checkout pipeline",
        "Asset optimization and deferred non-critical scripts to improve mobile page responsiveness",
      ],
      techStack: [
        "Shopify",
        "Liquid",
        "JavaScript",
        "Tailwind CSS",
        "Storefront API",
      ],
      githubUrl: "https://github.com/Saikiran8844/carrotkart-mobile-app",
      liveUrl: "https://carrotkart.live",
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
      accentColor: "#10b981",
      problem:
        "CarrotKart needed a fast, mobile-friendly Shopify storefront that made browsing and checking out frictionless without heavy third-party theme bloat.",
      role: "Independent Shopify & full-stack developer — theme engineering, integrations, and performance tuning.",
      approach: [
        "Built modular Liquid sections so store editors can update landing pages and collections without code changes.",
        "Deferred non-critical third-party scripts and optimized responsive product media loading.",
        "Simplified mobile variant selection and cart drawer interactions to shorten the path to checkout.",
      ],
      verifiedClaimIds: [],
      screenshots: [
        {
          caption: "Homepage & mobile catalog browsing (TODO: add real screenshot)",
          alt: "Placeholder slot for Carrotkart homepage screenshot",
        },
        {
          caption: "Product page & cart drawer flow (TODO: add real screenshot)",
          alt: "Placeholder slot for Carrotkart product and cart screenshot",
        },
      ],
    },
    {
      id: "legalassistant-ai",
      slug: "legalassistant-ai",
      title: "LegalAssistant AI",
      displayName: "LegalAssistant AI",
      subtitle: "Automated Legal Document & Case Workflow Engine",
      category: "Full-Stack",
      description:
        "Legal workflow application supporting document automation, case tracking, and role-based access control using Supabase, client-side DOCX templating, and analytics charts.",
      highlights: [
        "Dynamic legal document generation with DocxTemplater and client-side rendering",
        "Supabase authentication, role-based access control, and Postgres row-level security",
        "Caseload scheduling and interactive analytics dashboards with Recharts",
      ],
      techStack: [
        "React 19",
        "TypeScript",
        "Supabase",
        "DocxTemplater",
        "Tailwind CSS",
        "Vite",
      ],
      githubUrl: "https://github.com/Saikiran8844/legalassistant",
      liveUrl: "https://justra.vercel.app",
      gradient: "from-blue-500/20 via-indigo-500/10 to-transparent",
      accentColor: "#3b82f6",
      problem:
        "Legal teams spend repetitive time manually populating recurring document templates and tracking case statuses across disconnected spreadsheets.",
      role: "Full-stack developer — data model, Supabase RLS policies, templating pipeline, and React UI.",
      approach: [
        "Modeled multi-tenant cases and documents in Supabase Postgres with row-level security policies isolating firm data.",
        "Implemented client-side DOCX template merging via DocxTemplater for instant document previews without round-tripping sensitive drafts.",
        "Added structured dashboards for caseload tracking and upcoming deadlines.",
      ],
      verifiedClaimIds: [],
      screenshots: [
        {
          caption: "Case dashboard and analytics view (TODO: add real screenshot)",
          alt: "Placeholder slot for LegalAssistant AI dashboard screenshot",
        },
        {
          caption: "DOCX template generation workflow (TODO: add real screenshot)",
          alt: "Placeholder slot for LegalAssistant AI document templating screenshot",
        },
      ],
    },
    {
      id: "ai-interview-assistant",
      slug: "ai-interview-assistant",
      title: "AI Interview Assistant",
      displayName: "AI Interview Prep",
      subtitle: "Mock Technical Interviewer & Feedback Engine",
      category: "Generative AI",
      description:
        "AI-assisted technical interview prep platform delivering role-specific questions, streaming responses, and structured qualitative feedback rubrics.",
      highlights: [
        "Contextual mock technical interview generation tailored to role and seniority",
        "Streaming response UX with structured evaluation feedback",
        "Deployed on Vercel with responsive dark and light themes",
      ],
      techStack: [
        "TypeScript",
        "Next.js",
        "OpenAI / Gemini API",
        "Tailwind CSS",
        "Vercel",
      ],
      githubUrl: "https://github.com/Saikiran8844/AI_Interview_Assistant",
      liveUrl: "https://ai-interview-assistant-stage.vercel.app",
      gradient: "from-purple-500/20 via-violet-500/10 to-transparent",
      accentColor: "#8b5cf6",
      problem:
        "Engineers preparing for interviews often lack realistic, interactive practice sessions with immediate structured feedback on their answers.",
      role: "Creator & developer — prompt design, Next.js streaming API integration, and frontend.",
      approach: [
        "Used streaming API responses so interviewer follow-ups appear progressively instead of blocking on full completions.",
        "Prompted the model to score responses across clear rubric dimensions (correctness, clarity, edge cases) with actionable follow-up suggestions.",
        "Kept the interface keyboard-friendly and responsive across desktop and mobile.",
      ],
      verifiedClaimIds: [],
      screenshots: [
        {
          caption: "Interactive mock interview session (TODO: add real screenshot)",
          alt: "Placeholder slot for AI Interview Assistant session screenshot",
        },
        {
          caption: "Structured rubric feedback report (TODO: add real screenshot)",
          alt: "Placeholder slot for AI Interview Assistant feedback screenshot",
        },
      ],
    },
    {
      id: "NavvYug LMS",
      slug: "navvyug-lms",
      title: "NavvYug Learning Management System",
      displayName: "NavvYug LMS",
      subtitle: "Learning Management System for Students and Educators",
      category: "Full-Stack",
      description:
        "Learning management platform covering course organization, assessment submissions, progress tracking, and role-based workflows for students and educators.",
      highlights: [
        "Course management with syllabus structure, student analytics, and gradebook tracking",
        "Assessment workflows supporting assignment submissions and progress updates",
        "Role-based access control separating educator, student, and admin views",
      ],
      techStack: [
        "Java",
        "Spring Boot",
        "REST APIs",
        "Microservices",
        "Docker",
        "PostgreSQL",
      ],
      githubUrl: "https://github.com/Saikiran8844/navvyug-lms",
      liveUrl: "https://navvyug-lms.vercel.app",
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      accentColor: "#f59e0b",
      problem:
        "Institutions needed a unified platform to organize coursework, manage assignments, and give educators clear visibility into student progress.",
      role: "Backend & full-stack developer — Spring Boot API design, database schema, Docker setup, and integration.",
      approach: [
        "Structured backend services in Java & Spring Boot around clear course, enrollment, assignment, and grading domains.",
        "Implemented role-based authorization with PostgreSQL persistence and containerized deployments via Docker.",
        "Exposed REST APIs consumed by the web frontend for student and educator dashboards.",
      ],
      verifiedClaimIds: [],
      screenshots: [
        {
          caption: "Course catalog and syllabus view (TODO: add real screenshot)",
          alt: "Placeholder slot for NavvYug LMS course view screenshot",
        },
        {
          caption: "Educator gradebook and progress tracker (TODO: add real screenshot)",
          alt: "Placeholder slot for NavvYug LMS gradebook screenshot",
        },
      ],
    },
    {
      id: "back-office-connector-chatbot",
      slug: "back-office-connector-chatbot",
      title: "Back-Office Connector Chatbot",
      displayName: "Back-Office Bot",
      subtitle: "Enterprise Integration Middleware & Conversational Hub",
      category: "BackEnd",
      description:
        "Backend integration middleware connecting conversational AI agents with back-office ERP/CRM systems via asynchronous message queues and REST/webhook APIs.",
      highlights: [
        "REST and webhook middleware bridging chat interfaces with core enterprise services",
        "Asynchronous event routing and retry handling using RabbitMQ",
        "Secured API endpoints with OAuth2 token validation and rate limiting",
      ],
      techStack: [
        "Java",
        "Spring Boot",
        "Microservices",
        "REST APIs",
        "Docker",
        "RabbitMQ",
      ],
      githubUrl: "https://github.com/Saikiran8844",
      liveUrl: "#",
      gradient: "from-rose-500/20 via-pink-500/10 to-transparent",
      accentColor: "#f43f5e",
      problem:
        "Legacy back-office systems expose slow or brittle interfaces that break when called synchronously from conversational AI workflows.",
      role: "Backend engineer — middleware design, async queue integration, and API security.",
      approach: [
        "Decoupled chat requests from slow ERP/CRM calls using RabbitMQ message queues.",
        "Added idempotency checks and retry policies to protect downstream services.",
        "Enforced OAuth2 verification and granular rate limiting on external connector endpoints.",
      ],
      verifiedClaimIds: [],
      screenshots: [
        {
          caption: "System integration flow diagram (TODO: add real diagram)",
          alt: "Placeholder slot for Back-Office Connector Chatbot diagram",
        },
      ],
    },
  ] as PersonalWork[],

  // Grouped skills for the About section (enriched from resume PDF)
  skills: [
    {
      category: "Backend & Security",
      skills: [
        "Java",
        "Spring Boot",
        "Microservices",
        "REST & SOAP/Axis2",
        "JPA / Hibernate",
        "Spring Cloud Gateway",
        "Apache Camel",
        "Kafka / IBM MQ",
        "MySQL & PostgreSQL",
        "Redis",
        "OAuth2 / JWT / SAML 2.0",
        "Okta / Keycloak / AD",
        "RBAC",
      ],
      iconName: "Server",
    },
    {
      category: "Frontend",
      skills: [
        "TypeScript",
        "JavaScript",
        "React 19",
        "Next.js",
        "Angular",
        "Vue 3",
        "Tailwind CSS",
        "HTML5 / CSS3",
      ],
      iconName: "Code",
    },
    {
      category: "Shopify",
      skills: [
        "Shopify Liquid",
        "Storefront API",
        "Custom Themes",
        "Cart & Checkout UX",
        "Core Web Vitals",
      ],
      iconName: "ShoppingBag",
    },
    {
      category: "AI / MCP & Testing",
      skills: [
        "Generative AI",
        "LiteLLM",
        "Vertex AI",
        "Flask / Python",
        "Model Context Protocol (MCP)",
        "Gemini & OpenAI APIs",
        "Playwright / Cucumber",
        "JUnit / Mockito",
      ],
      iconName: "Bot",
    },
    {
      category: "Cloud, DevOps & Observability",
      skills: [
        "AWS (Lambda, S3, RDS, SNS, IAM)",
        "GCP (GKE, Vertex AI, Cloud Functions)",
        "Docker & Kubernetes",
        "OpenShift",
        "Bamboo / Maven / Git",
        "CI/CD Pipelines",
        "Datadog",
        "Swagger / OpenAPI",
      ],
      iconName: "Wrench",
    },
  ] as SkillCategory[],

  focusAreas: [
    {
      title: "Backend & Distributed Services",
      description:
        "Designing modular Java/Spring Boot services with reliable messaging, caching, and auth.",
    },
    {
      title: "Shopify & Full-Stack Web Apps",
      description:
        "Building fast custom Shopify storefronts and React/Next.js applications.",
    },
    {
      title: "AI & Developer Tooling",
      description:
        "Shipping MCP integrations, LLM workflows, and editor extensions that remove manual friction.",
    },
  ],
};

export function getWorkBySlug(slug: string): PersonalWork | undefined {
  return PERSONAL_DATA.works.find((w) => w.slug === slug);
}
