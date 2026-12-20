export type ClaimSection = "hero" | "experience" | "projects" | "blog" | "testimonials";

export interface NumericClaim {
  id: string;
  section: ClaimSection;
  context: string;
  value: string;
  label: string;
  verified: boolean;
  source: string;
  note?: string;
}

/**
 * Single source of truth for numeric claims across the portfolio.
 *
 * Rules:
 * - Set `verified: true` and populate `source` ONLY after confirming the metric
 *   with real logs, analytics, benchmarks, or public references.
 * - While `verified: false`, the UI either omits the claim or renders an
 *   explicit "illustrative" badge so nothing misleading is presented as fact.
 */
export const NUMERIC_CLAIMS: Record<string, NumericClaim> = {
  // Hero
  yearsExperience: {
    id: "yearsExperience",
    section: "hero",
    context: "Overall engineering tenure (Apr 2023 – Present at Thales DIS India)",
    value: "Apr 2023 – Present",
    label: "Software Engineer II at Thales DIS India PVT Limited",
    verified: true,
    source: "User-provided resume PDF",
  },

  // Verified Experience — Thales DIS India PVT Limited (Apr 2023 – Present)
  thalesDailyRequests: {
    id: "thalesDailyRequests",
    section: "experience",
    context: "Thales DIS India — Spring Boot microservices",
    value: "10,000+",
    label: "Daily API requests (p95 < 200ms)",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },
  thalesOnboardingTime: {
    id: "thalesOnboardingTime",
    section: "experience",
    context: "Thales DIS India — SAML 2.0 / OAuth 2.0 / Okta / Keycloak / AD SSO",
    value: "−25%",
    label: "Enterprise onboarding time",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },
  thalesLicenseProvisioning: {
    id: "thalesLicenseProvisioning",
    section: "experience",
    context: "Thales DIS India — SAP, Salesforce, MuleSoft & ERP automation",
    value: "−35%",
    label: "License provisioning turnaround",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },
  thalesAvailability: {
    id: "thalesAvailability",
    section: "experience",
    context: "Thales DIS India — Docker, Kubernetes, GKE, CI/CD",
    value: "99.9%",
    label: "Production availability (zero downtime)",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },
  thalesOpsOverhead: {
    id: "thalesOpsOverhead",
    section: "experience",
    context: "Thales DIS India — Kubernetes CronJobs automation",
    value: "−40%",
    label: "Operational overhead",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },
  thalesTestCoverage: {
    id: "thalesTestCoverage",
    section: "experience",
    context: "Thales DIS India — AI test-gen across 150 services (Cucumber, Playwright, LLM)",
    value: "30% → 75%",
    label: "Automated test coverage (150 services)",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },
  thalesRegressionTime: {
    id: "thalesRegressionTime",
    section: "experience",
    context: "Thales DIS India — product-compatibility regression cycles",
    value: "~90%",
    label: "Less manual regression testing",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },
  thalesProdBugs: {
    id: "thalesProdBugs",
    section: "experience",
    context: "Thales DIS India — mentoring junior engineers",
    value: "−30%",
    label: "Production bugs YoY",
    verified: true,
    source: "User-provided resume PDF (Thales DIS India)",
  },

  // Experience — Current Role (Simulated telemetry)
  clusterRps: {
    id: "clusterRps",
    section: "experience",
    context: "Current role telemetry panel",
    value: "4,820",
    label: "Requests per second (RPS)",
    verified: false,
    source: "Simulated visualization only — not live employer telemetry",
  },
  clusterP99: {
    id: "clusterP99",
    section: "experience",
    context: "Current role telemetry panel",
    value: "12ms",
    label: "p99 latency",
    verified: false,
    source: "Simulated visualization only — not live employer telemetry",
  },
  clusterUptime: {
    id: "clusterUptime",
    section: "experience",
    context: "Current role telemetry panel (API Gateway)",
    value: "99.99%",
    label: "API Gateway uptime",
    verified: false,
    source: "Simulated visualization only — not live employer telemetry",
  },
  clusterDroppedMsgs: {
    id: "clusterDroppedMsgs",
    section: "experience",
    context: "Current role telemetry panel (Event Bus)",
    value: "0",
    label: "Dropped messages",
    verified: false,
    source: "Simulated visualization only — not live employer telemetry",
  },

  // Experience & Projects — Carrotkart
  carrotkartFcp: {
    id: "carrotkartFcp",
    section: "experience",
    context: "Carrotkart storefront",
    value: "0.78s",
    label: "First Contentful Paint",
    verified: false,
    source: "TODO: Attach Lighthouse / WebPageTest report URL",
  },
  carrotkartLighthouse: {
    id: "carrotkartLighthouse",
    section: "experience",
    context: "CarrotKart storefront",
    value: "100/100",
    label: "Lighthouse Performance score",
    verified: false,
    source: "TODO: Attach Lighthouse mobile & desktop report",
  },
  carrotkartConvLiftExperience: {
    id: "carrotkartConvLiftExperience",
    section: "experience",
    context: "Carrotkart storefront",
    value: "+34.2%",
    label: "Conversion lift",
    verified: false,
    source: "TODO: Reconcile discrepancy (+28% project card vs +34.2% experience vs +38% blog/testimonial)",
  },
  carrotkartUptime: {
    id: "carrotkartUptime",
    section: "experience",
    context: "Carrotkart storefront",
    value: "99.98%",
    label: "Storefront uptime",
    verified: false,
    source: "TODO: Provide Shopify/uptime monitor export",
  },
  carrotkartCheckoutSpeed: {
    id: "carrotkartCheckoutSpeed",
    section: "projects",
    context: "Carrotkart project card",
    value: "320ms",
    label: "Checkout latency",
    verified: false,
    source: "TODO: Verify checkout timing measurement",
  },
  carrotkartConvRateCard: {
    id: "carrotkartConvRateCard",
    section: "projects",
    context: "Carrotkart project card",
    value: "+28%",
    label: "Conversion rate",
    verified: false,
    source: "TODO: Reconcile with +34.2% / +38% claims",
  },

  // Projects — Vercel Extension
  vercelDeployTime: {
    id: "vercelDeployTime",
    section: "projects",
    context: "Vercel Extension project card",
    value: "480ms",
    label: "Deploy trigger response time",
    verified: false,
    source: "TODO: Verify API benchmark or keep omitted",
  },

  // Projects — AI Interview Assistant
  aiInterviewCritique: {
    id: "aiInterviewCritique",
    section: "projects",
    context: "AI Interview Assistant project card",
    value: "94.8%",
    label: "AI critique accuracy score",
    verified: false,
    source: "TODO: Provide evaluation dataset & methodology",
  },

  // Projects — NavvYug LMS
  navvyugUptime: {
    id: "navvyugUptime",
    section: "projects",
    context: "NavvYug LMS project card",
    value: "99.9%",
    label: "Platform uptime",
    verified: false,
    source: "TODO: Provide uptime log or remove",
  },

  // Projects — Back-Office Connector
  backOfficeThroughput: {
    id: "backOfficeThroughput",
    section: "projects",
    context: "Back-Office Connector Chatbot project card",
    value: "2.4k req/sec",
    label: "Event throughput",
    verified: false,
    source: "TODO: Provide load test result (k6/JMeter)",
  },
  backOfficeQueueLag: {
    id: "backOfficeQueueLag",
    section: "projects",
    context: "Back-Office Connector Chatbot project card",
    value: "0 lag",
    label: "RabbitMQ queue lag",
    verified: false,
    source: "TODO: Provide broker metrics or label illustrative",
  },

  // Blog highlight metrics
  blogShopifyConv: {
    id: "blogShopifyConv",
    section: "blog",
    context: "Blog: Architecting High-Speed Shopify Storefronts",
    value: "+38%",
    label: "Conversion Rate Increase",
    verified: false,
    source: "TODO: Confirm Shopify analytics source & reconcile with +28% / +34.2%",
  },
  blogHeadlessFcp: {
    id: "blogHeadlessFcp",
    section: "blog",
    context: "Blog: Headless Shopify with Next.js",
    value: "0.4s",
    label: "First Contentful Paint",
    verified: false,
    source: "TODO: Attach benchmark conditions & tool output",
  },
  blogCartAbandonment: {
    id: "blogCartAbandonment",
    section: "blog",
    context: "Blog: E-Commerce CRO Playbook",
    value: "-24%",
    label: "Cart Abandonment Rate",
    verified: false,
    source: "TODO: Supply before/after cohort data",
  },
  blogAutomatedDossiers: {
    id: "blogAutomatedDossiers",
    section: "blog",
    context: "Blog: Production Full-Stack React 19 & Supabase",
    value: "10k+",
    label: "Automated Dossiers Generated",
    verified: false,
    source: "TODO: Confirm database count or relabel illustrative",
  },
  blogRepeatOrders: {
    id: "blogRepeatOrders",
    section: "blog",
    context: "Blog: Retention Engineering",
    value: "+42%",
    label: "60-Day Repeat Order Rate",
    verified: false,
    source: "TODO: Supply Klaviyo/Shopify cohort source",
  },
  blogStreamingTtft: {
    id: "blogStreamingTtft",
    section: "blog",
    context: "Blog: Streaming LLMs & Voice Synthesis",
    value: "<120ms",
    label: "Time-to-First-Token",
    verified: false,
    source: "TODO: Specify model, region, and benchmark trace",
  },
  blogContextCaching: {
    id: "blogContextCaching",
    section: "blog",
    context: "Blog: Context Caching & KV State Reuse",
    value: "-85%",
    label: "Inference Latency & Cost",
    verified: false,
    source: "TODO: Reference provider pricing/benchmark or label illustrative",
  },
  blogHolStalls: {
    id: "blogHolStalls",
    section: "blog",
    context: "Blog: Taming Head-of-Line Blocking",
    value: "0ms",
    label: "Cross-Stream Packet Stalls",
    verified: false,
    source: "TODO: Qualify as theoretical protocol property or label illustrative",
  },
  blogConstrainedDecoding: {
    id: "blogConstrainedDecoding",
    section: "blog",
    context: "Blog: Constrained Decoding & Structured Outputs",
    value: "100%",
    label: "Schema Determinism",
    verified: false,
    source: "TODO: Qualify grammar-guarantee conditions or label illustrative",
  },
  blogContinuousProfiling: {
    id: "blogContinuousProfiling",
    section: "blog",
    context: "Blog: Continuous Profiling in Production",
    value: "<0.8%",
    label: "Production CPU Overhead",
    verified: false,
    source: "TODO: Cite eBPF profiler benchmark (e.g. Pyroscope/Parca)",
  },
  blogModelRouting: {
    id: "blogModelRouting",
    section: "blog",
    context: "Blog: Dynamic Model Routing",
    value: "-74%",
    label: "Fleet Token Spend",
    verified: false,
    source: "TODO: Supply routing eval or label illustrative",
  },

  // Testimonials
  testimonialRating: {
    id: "testimonialRating",
    section: "testimonials",
    context: "Testimonials header badge",
    value: "5.0 / 5.0",
    label: "Verified reviews rating",
    verified: false,
    source: "TODO: Confirm real client reviews before displaying",
  },
  testimonialOnTime: {
    id: "testimonialOnTime",
    section: "testimonials",
    context: "Testimonials header badge",
    value: "100%",
    label: "On-time delivery",
    verified: false,
    source: "TODO: Supply verified project delivery record",
  },
};

export function getVerifiedClaimsForSection(section: ClaimSection): NumericClaim[] {
  return Object.values(NUMERIC_CLAIMS).filter(
    (c) => c.section === section && c.verified
  );
}

export function getAllClaimsList(): NumericClaim[] {
  return Object.values(NUMERIC_CLAIMS);
}
