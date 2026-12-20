export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  badge: string;
  color: string;
  hidden?: boolean;
  motifType:
    | "planetary-orb"
    | "mobius-loop"
    | "synaptic-ai"
    | "cart-core"
    | "network-bridge"
    | "radar-shield"
    | "git-branch"
    | "cloud-cube"
    | "mobile-wireframe"
    | "cipher-matrix"
    | "speed-gauge"
    | "turbine";
}

/**
 * Full service catalog.
 * Only the 5 services backed by real project evidence are visible by default.
 * Others are retained with `hidden: true` for future reuse once evidence exists.
 */
export const ALL_SERVICES: ServiceItem[] = [
  {
    id: "full-stack-web-dev",
    title: "Full-Stack Web Dev",
    subtitle:
      "Production backends coupled with clean, responsive React and Next.js frontends.",
    code: "[FS.DEV.01]",
    badge: "REACT 19 // NEXT.JS",
    color: "#f59e0b",
    motifType: "planetary-orb",
  },
  {
    id: "shopify-builder",
    title: "Shopify & E-Commerce",
    subtitle:
      "Custom Liquid storefronts built for fast mobile browsing and frictionless checkout.",
    code: "[SHPFY.02]",
    badge: "LIQUID // STOREFRONT",
    color: "#10b981",
    motifType: "cart-core",
  },
  {
    id: "microservices-cloud-backend",
    title: "Microservices & Cloud Backend",
    subtitle:
      "Java & Spring Boot services with RabbitMQ queues, Redis caching, and OAuth2 security.",
    code: "[MSVC.03]",
    badge: "SPRING BOOT // DOCKER",
    color: "#6366f1",
    motifType: "cloud-cube",
  },
  {
    id: "prompt-engineering-ai",
    title: "AI / MCP Tooling",
    subtitle:
      "Agentic LLM workflows, Model Context Protocol (MCP) tools, and developer extensions.",
    code: "[AI.MCP.04]",
    badge: "MCP // GEMINI // OPENAI",
    color: "#8b5cf6",
    motifType: "synaptic-ai",
  },
  {
    id: "performance-core-web-vitals",
    title: "Performance (Core Web Vitals)",
    subtitle:
      "Asset optimization, script deferral, and bundle trimming for faster mobile loads.",
    code: "[PERF.05]",
    badge: "CWV // SPEED",
    color: "#22c55e",
    motifType: "speed-gauge",
  },
  // Hidden until backed by direct public project evidence:
  {
    id: "influencer-marketing-bridge",
    title: "Influencer Marketing & Brand Bridge",
    subtitle:
      "Strategic catalyst connecting ambitious tech brands with creator communities.",
    code: "[INFL.06]",
    badge: "SOCIAL // REACH",
    color: "#f43f5e",
    hidden: true,
    motifType: "network-bridge",
  },
  {
    id: "technical-consulting-freelance",
    title: "Technical Consulting & Sprints",
    subtitle:
      "Turnkey software delivery, roadmaps, and code health audits.",
    code: "[CONS.07]",
    badge: "CONSULTING // FREELANCE",
    color: "#06b6d4",
    hidden: true,
    motifType: "radar-shield",
  },
  {
    id: "open-source-developer",
    title: "Open Source Tooling",
    subtitle:
      "Reusable developer CLI utilities, libraries, and public GitHub packages.",
    code: "[OSS.08]",
    badge: "OPEN SOURCE // GITHUB",
    color: "#eab308",
    hidden: true,
    motifType: "git-branch",
  },
  {
    id: "mobile-app-engineering",
    title: "Mobile App Development",
    subtitle:
      "Cross-platform Flutter & React Native interfaces with native telemetry.",
    code: "[MOBL.09]",
    badge: "FLUTTER // CROSS-PLATFORM",
    color: "#14b8a6",
    hidden: true,
    motifType: "mobile-wireframe",
  },
  {
    id: "creative-webgl-3d-motion",
    title: "Creative WebGL & 3D Motion",
    subtitle:
      "Three.js, WebGL shader pipelines, and kinetic GSAP rigs.",
    code: "[GL.10]",
    badge: "THREE.JS // WEBGL",
    color: "#f97316",
    hidden: true,
    motifType: "mobius-loop",
  },
  {
    id: "database-security-architecture",
    title: "Database Security & RLS",
    subtitle:
      "Postgres Row-Level Security, Supabase schemas, and Redis caching topologies.",
    code: "[SEC.11]",
    badge: "POSTGRES // RLS",
    color: "#ef4444",
    hidden: true,
    motifType: "cipher-matrix",
  },
  {
    id: "developer-automation-tooling",
    title: "Developer Automation & CI/CD",
    subtitle:
      "Automated testing suites, Playwright runs, and webhook automation.",
    code: "[AUTO.12]",
    badge: "PLAYWRIGHT // CI/CD",
    color: "#a855f7",
    hidden: true,
    motifType: "turbine",
  },
];

export const VISIBLE_SERVICES = ALL_SERVICES.filter((s) => !s.hidden);
