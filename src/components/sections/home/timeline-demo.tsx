"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Bot,
  Building2,
  CheckCircle2,
  Cloud,
  KeyRound,
  Scale,
  Server,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useMotionPreference } from "@/providers/motion-provider";
import { NUMERIC_CLAIMS } from "@/data/claims";
import {
  BorderBeam,
  GsapSpotlightCard,
} from "@/components/common/gsap-primitives";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const FocusThreeMesh = dynamic(
  () => import("./focus-three-mesh").then((m) => m.FocusThreeMesh),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[240px] sm:h-[280px] rounded-2xl border border-border/50 bg-card/50 flex items-center justify-center text-xs font-mono text-muted-foreground">
        Loading 3D WebGL preview...
      </div>
    ),
  }
);


type ThalesTab = "backend" | "security" | "cloud" | "genai";

interface DomainSpec {
  id: ThalesTab;
  index: string;
  label: string;
  headline: string;
  accent: string;
  icon: React.ReactNode;
  highlights: string[];
  stack: string[];
  nodes: { label: string; sub: string }[];
}

const THALES_DOMAINS: DomainSpec[] = [
  {
    id: "backend",
    index: "01",
    label: "Backend & APIs",
    headline: "High-throughput microservices & enterprise integrations",
    accent: "#ef4444",
    icon: <Server className="size-4" />,
    highlights: [
      "Built and scaled B2B/B2C platforms with Angular, Java, Spring Boot, microservices, MySQL, and REST APIs for onboarding, entitlement management, and self-service ops.",
      "Sustained 10,000+ daily production API requests at p95 < 200 ms via async processing, orchestration, and distributed caching.",
      "Automated end-to-end license provisioning across SAP, Salesforce, MuleSoft, and ERP systems — cutting turnaround by 35%.",
      "Engineered retry orchestration, dead-letter queues, circuit breakers, exponential backoff, and Swagger/OpenAPI + SOAP/Axis2 contracts.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Angular",
      "MySQL",
      "Spring Cloud GW",
      "Apache Camel",
      "Kafka",
      "IBM MQ",
      "SOAP / Axis2",
      "OpenAPI",
    ],
    nodes: [
      { label: "Gateway", sub: "Spring Cloud GW" },
      { label: "Core Services", sub: "Java / Spring Boot" },
      { label: "Event Bus", sub: "Kafka / IBM MQ" },
      { label: "ERP Sync", sub: "SAP / Salesforce" },
    ],
  },
  {
    id: "security",
    index: "02",
    label: "Auth & SSO",
    headline: "Enterprise identity, RBAC & extensible plugin frameworks",
    accent: "#3b82f6",
    icon: <KeyRound className="size-4" />,
    highlights: [
      "Cut enterprise onboarding time by 25% by integrating SAML 2.0, OAuth 2.0, JWT, Okta, Keycloak, and Active Directory SSO.",
      "Engineered RBAC authorization, JWT lifecycle management, Redis-clustered sessions, and credential orchestration.",
      "Designed extensible licensing frameworks letting customers inject custom business logic via REST APIs, JAR plugins, DLL adapters, and SOAP without changing core services.",
    ],
    stack: [
      "OAuth 2.0",
      "SAML 2.0",
      "JWT",
      "Okta SSO",
      "Keycloak",
      "Active Directory",
      "RBAC",
      "Redis Sessions",
      "JAR Plugins",
      "DLL Adapters",
    ],
    nodes: [
      { label: "IdP Layer", sub: "Okta / Keycloak / AD" },
      { label: "Protocols", sub: "OAuth2 / SAML 2.0" },
      { label: "Sessions", sub: "Redis Cluster + RBAC" },
      { label: "Extensions", sub: "JAR / DLL / REST" },
    ],
  },
  {
    id: "cloud",
    index: "03",
    label: "Cloud & DevOps",
    headline: "Zero-downtime Kubernetes delivery & observability",
    accent: "#10b981",
    icon: <Cloud className="size-4" />,
    highlights: [
      "Achieved 99.9% production availability with zero downtime via Docker, Kubernetes, GKE, auto-scaling, and fault-tolerant CI/CD releases.",
      "Cut operational overhead by 40% using Kubernetes CronJobs to automate notifications, analytics, archival, and reconciliation.",
      "Built centralized audit logging, Datadog dashboards, and proactive alerting pipelines to accelerate issue triage.",
      "Automated build, test, and release pipelines with Bamboo, Maven, Git, Docker, and Kubernetes across Agile/Scrum sprints.",
    ],
    stack: [
      "Docker",
      "Kubernetes",
      "GKE",
      "OpenShift",
      "AWS (Lambda/S3/RDS)",
      "GCP (Vertex/GCF)",
      "Bamboo",
      "Maven",
      "Datadog",
    ],
    nodes: [
      { label: "CI Pipeline", sub: "Git / Bamboo / Maven" },
      { label: "Containers", sub: "Docker / OpenShift" },
      { label: "Orchestration", sub: "GKE + CronJobs" },
      { label: "Telemetry", sub: "Datadog + Audit Logs" },
    ],
  },
  {
    id: "genai",
    index: "04",
    label: "GenAI & QA",
    headline: "Applied AI tooling, Db Migrator & 150-service test automation",
    accent: "#8b5cf6",
    icon: <Bot className="size-4" />,
    highlights: [
      "Lifted automated test coverage from 30% to 75% across 150 services and cut manual regression time by ~90% with AI test-generation (Cucumber, Playwright, LLMs).",
      "Built LiteLLM, Python, and Flask automation for Jira workflows, reminders, code scaffolding, and developer tasks.",
      "Developed \"Db Migrator\" — an AI utility converting legacy DB schemas into target-schema migration scripts.",
      "Implemented an AI enterprise portal with natural-language workflow assistance, and mentored junior engineers (−30% YoY production bugs).",
    ],
    stack: [
      "LiteLLM",
      "Vertex AI",
      "Python",
      "Flask",
      "Cucumber",
      "Playwright",
      "JUnit / Mockito",
      "Db Migrator",
      "Mentoring",
    ],
    nodes: [
      { label: "LLM Router", sub: "LiteLLM / Vertex AI" },
      { label: "Automation", sub: "Jira & Scaffolding" },
      { label: "Db Migrator", sub: "Schema Conversion" },
      { label: "AI Test-Gen", sub: "150 Services (75%)" },
    ],
  },
];

const PRIMARY_METRICS = [
  NUMERIC_CLAIMS.thalesDailyRequests,
  NUMERIC_CLAIMS.thalesLicenseProvisioning,
  NUMERIC_CLAIMS.thalesTestCoverage,
  NUMERIC_CLAIMS.thalesAvailability,
];

const SECONDARY_METRICS = [
  NUMERIC_CLAIMS.thalesOnboardingTime,
  NUMERIC_CLAIMS.thalesOpsOverhead,
  NUMERIC_CLAIMS.thalesRegressionTime,
  NUMERIC_CLAIMS.thalesProdBugs,
];

const FREELANCE_CHAPTERS = [
  {
    index: "02",
    period: "2026 – Present",
    tag: "FREELANCE · AI",
    title: "Justra LegalAssistant",
    subtitle: "Legal Document & Case Workflow Engine",
    href: "https://justra.vercel.app",
    linkLabel: "justra.vercel.app",
    accent: "#3b82f6",
    icon: <Scale className="size-5 text-blue-400" />,
    summary:
      "Automated DOCX contract generation, Supabase Postgres RLS multi-tenancy, caseload tracking, and MCP precedent-search workflows.",
    stack: ["React 19", "Supabase RLS", "DocxTemplater", "MCP"],
  },
  {
    index: "03",
    period: "Dec 2025 – Present",
    tag: "FREELANCE · SHOPIFY",
    title: "Carrotkart",
    subtitle: "Production Shopify E-Commerce Storefront",
    href: "https://carrotkart.live",
    linkLabel: "carrotkart.live",
    accent: "#10b981",
    icon: <ShoppingBag className="size-5 text-emerald-400" />,
    summary:
      "Custom Shopify Liquid theme engineering, mobile-first catalog browsing, streamlined cart drawer UX, and storefront speed optimization.",
    stack: ["Shopify Liquid", "Storefront API", "Tailwind CSS"],
  },
  {
    index: "04",
    period: "Jan – Mar 2026",
    tag: "FREELANCE · LMS",
    title: "Navyug Edu Tech",
    subtitle: "Scalable Learning Management System",
    href: "https://navvyug-lms.vercel.app",
    linkLabel: "navvyug-lms.vercel.app",
    accent: "#f59e0b",
    icon: <BookOpen className="size-5 text-amber-400" />,
    summary:
      "Spring Boot 3 REST microservices, PostgreSQL persistence, Dockerized deployment, syllabus tracking, assessments, and role-based RBAC.",
    stack: ["Java", "Spring Boot 3", "PostgreSQL", "Docker"],
  },
];

export function TimelineDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const [activeTab, setActiveTab] = useState<ThalesTab>("backend");
  const [rps, setRps] = useState(4820);
  const [latency, setLatency] = useState(12);

  const currentDomain =
    THALES_DOMAINS.find((d) => d.id === activeTab) || THALES_DOMAINS[0];

  useEffect(() => {
    if (isReducedMotion) return;
    const interval = setInterval(() => {
      setRps((prev) => prev + Math.floor(Math.random() * 41) - 20);
      setLatency((prev) =>
        Math.max(8, Math.min(22, prev + (Math.random() > 0.5 ? 1 : -1)))
      );
    }, 2200);
    return () => clearInterval(interval);
  }, [isReducedMotion]);

  useGSAP(
    () => {
      if (isReducedMotion) return;

      // Kinetic headline clip reveal
      gsap.from(".gsap-exp-line", {
        yPercent: 115,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // Metric bento tiles stagger
      gsap.from(".gsap-exp-metric", {
        y: 28,
        scale: 0.96,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-exp-metrics",
          start: "top 84%",
          once: true,
        },
      });

      // Main Thales stage reveal
      gsap.from(".gsap-exp-stage", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-exp-stage",
          start: "top 84%",
          once: true,
        },
      });

      // Freelance chapter cards stagger
      gsap.from(".gsap-exp-chapter", {
        y: 34,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-exp-chapters",
          start: "top 84%",
          once: true,
        },
      });

      // Subtle scrubbed parallax on giant backdrop watermark
      gsap.to(".gsap-exp-watermark", {
        x: -70,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.4,
        },
      });
    },
    { scope: sectionRef, dependencies: [isReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-16 bg-background text-foreground border-t border-border/50 overflow-hidden scroll-mt-24"
    >
      {/* Subtle drifting editorial backdrop watermark */}
      <div
        aria-hidden="true"
        className="gsap-exp-watermark pointer-events-none select-none absolute top-14 left-0 text-[16vw] font-black uppercase tracking-tighter text-foreground/[0.025] leading-none whitespace-nowrap"
      >
        EXPERIENCE · THALES · CRAFT
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-12 sm:space-y-14">
        {/* ── 1. New-Age Editorial Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary font-bold mb-3">
              <Building2 className="size-3.5" />
              <span>Career &amp; Experience // 2023 – Present</span>
            </p>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-foreground leading-[0.98]">
              <span className="block overflow-hidden">
                <span className="gsap-exp-line block">Built at scale.</span>
              </span>
              <span className="block overflow-hidden">
                <span className="gsap-exp-line block bg-gradient-to-r from-primary via-rose-400 to-amber-400 bg-clip-text text-transparent">
                  Shipped every sprint.
                </span>
              </span>
            </h2>
          </div>

          {/* Quick role identity pill */}
          <div className="rounded-2xl border border-border bg-card/85 backdrop-blur-md px-5 py-3.5 flex items-center gap-3 w-fit shadow-sm">
            <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
              {!isReducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
            </span>
            <div className="text-xs font-mono leading-snug">
              <div className="font-bold text-foreground">
                Thales DIS India PVT Limited
              </div>
              <div className="text-muted-foreground">
                Software Engineer II · Apr 2023 – Present · New Delhi
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. Verified Impact Bento Strip (Resume PDF) ── */}
        <div className="space-y-3">
          <div className="gsap-exp-metrics grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRIMARY_METRICS.map((m, idx) => (
              <GsapSpotlightCard
                key={m.id}
                accentColor="#c93a2a"
                className="gsap-exp-metric group relative rounded-2xl border border-border bg-card/90 p-5 sm:p-6 overflow-hidden shadow-sm hover:border-primary/50 transition-colors"
              >
                <div className="relative z-10">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
                    {`0${idx + 1} // Verified`}
                  </div>
                  <div className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                    {m.value}
                  </div>
                  <div className="text-xs font-mono text-muted-foreground mt-1.5 leading-snug">
                    {m.label}
                  </div>
                </div>
              </GsapSpotlightCard>
            ))}
          </div>

          {/* Secondary Verified Impact Chips */}
          <div className="flex flex-wrap gap-2">
            {SECONDARY_METRICS.map((m) => (
              <div
                key={m.id}
                className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/75 px-3.5 py-1.5 text-xs font-mono"
              >
                <span className="font-black text-foreground">{m.value}</span>
                <span className="text-muted-foreground">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── 3. Interactive Thales DIS India Domain Stage ── */}
        <div className="gsap-exp-stage group relative rounded-3xl border border-border bg-card/90 backdrop-blur-xl p-6 sm:p-8 lg:p-10 overflow-hidden shadow-xl">
          <BorderBeam color={currentDomain.accent} duration={5.5} />

          {/* Ambient glow matching active domain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[110px] opacity-20 transition-colors duration-500"
            style={{ backgroundColor: currentDomain.accent }}
          />

          {/* Top Bar: Role + Domain Tab Switcher with Shared layoutId Pill */}
          <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-6 border-b border-border/70">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                Chapter 01 // Full-Time Role
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                Core Engineering Pillars at Thales
              </h3>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 rounded-2xl border border-border bg-background/70 w-fit"
              role="tablist"
              aria-label="Thales engineering pillars"
            >
              {THALES_DOMAINS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-xs font-mono font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="thales-domain-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-xl shadow-sm"
                        style={{ backgroundColor: tab.accent }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Domain Content Grid */}
          <div className="relative z-10 pt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentDomain.id}
                role="tabpanel"
                initial={isReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left: Editorial Copy & Highlights */}
                <div className="lg:col-span-7 space-y-5 relative">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 -left-2 text-7xl sm:text-8xl font-black text-foreground/[0.04] leading-none"
                  >
                    {currentDomain.index}
                  </div>
                  <h4 className="relative text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-snug">
                    {currentDomain.headline}
                  </h4>

                  <ul className="relative space-y-3">
                    {currentDomain.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-muted-foreground leading-relaxed"
                      >
                        <CheckCircle2
                          className="size-4 shrink-0 mt-1"
                          style={{ color: currentDomain.accent }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative flex flex-wrap gap-1.5 pt-2">
                    {currentDomain.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border/80 bg-muted/60 px-2.5 py-1 text-[11px] font-mono text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Visual Flow Pipeline Diagram */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                    Architecture Flow // {currentDomain.label}
                  </div>

                  <div className="relative pl-6 space-y-3">
                    {/* Connecting vertical gradient rail */}
                    <div
                      aria-hidden="true"
                      className="absolute left-2 top-3 bottom-3 w-[2px] rounded-full opacity-50"
                      style={{ backgroundColor: currentDomain.accent }}
                    />

                    {currentDomain.nodes.map((node, i) => (
                      <motion.div
                        key={node.label}
                        initial={isReducedMotion ? false : { opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06, duration: 0.25 }}
                        className="relative rounded-2xl border border-border/80 bg-background/80 p-4 flex items-center justify-between gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -left-[22px] size-3 rounded-full border-2 border-background"
                          style={{ backgroundColor: currentDomain.accent }}
                        />
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                            Step 0{i + 1} · {node.label}
                          </div>
                          <div className="text-sm font-bold text-foreground mt-0.5">
                            {node.sub}
                          </div>
                        </div>
                        <span
                          className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border"
                          style={{
                            borderColor: `${currentDomain.accent}55`,
                            backgroundColor: `${currentDomain.accent}18`,
                          }}
                        >
                          0{i + 1}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Strip: Clearly Labeled Simulated Telemetry */}
          <div className="relative z-10 mt-8 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-2">
              <Activity className="size-3.5 text-primary" />
              <span className="font-semibold text-foreground">
                Simulated Cluster Preview
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] border border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300">
                Illustrative — not live employer telemetry
              </span>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <span>
                Demo RPS:{" "}
                <strong className="text-foreground">
                  {rps.toLocaleString()}
                </strong>
              </span>
              <span>
                Demo p99: <strong className="text-foreground">{latency}ms</strong>
              </span>
            </div>
          </div>
        </div>

        {/* ── 4. Independent Builds & Freelance Chapters Bento ── */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                Independent &amp; Freelance Chapters
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
                Beyond full-time work.
              </h3>
            </div>
          </div>

          <div className="gsap-exp-chapters grid grid-cols-1 md:grid-cols-3 gap-6">
            {FREELANCE_CHAPTERS.map((item) => (
              <GsapSpotlightCard
                key={item.title}
                accentColor={item.accent}
                className="gsap-exp-chapter group flex flex-col justify-between rounded-3xl border border-border bg-card/90 p-6 shadow-sm hover:border-primary/50 hover:shadow-xl transition-shadow"
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      {item.index} · {item.period}
                    </span>
                    <div className="size-9 rounded-xl border border-border bg-background/80 flex items-center justify-center">
                      {item.icon}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-primary font-bold">
                      {item.tag}
                    </div>
                    <h4 className="text-xl font-bold text-foreground mt-1">
                      {item.title}
                    </h4>
                    <p className="text-xs font-mono text-muted-foreground">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-4 border-t border-border/60 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-muted/70 border border-border/60 px-2.5 py-0.5 text-[10px] font-mono text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </GsapSpotlightCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
