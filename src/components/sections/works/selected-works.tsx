"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { PERSONAL_DATA, PersonalWork } from "@/data/resume-data";
import { useMotionPreference } from "@/providers/motion-provider";
import {
  BorderBeam,
  GsapSpotlightCard,
} from "@/components/common/gsap-primitives";
import {
  ArrowUpRight,
  Bot,
  ChevronRight,
  Code2,
  Cpu,
  FileCode,
  Filter,
  Globe,
  GraduationCap,
  Radio,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const CardDeckDealer = dynamic(() => import("./card-deck-dealer"), {
  ssr: false,
  loading: () => (
    <div className="rounded-3xl border border-border bg-card/60 p-12 text-center text-xs font-mono text-muted-foreground">
      Loading 3D card deck...
    </div>
  ),
});

// Upgraded animated mini-stages (purely visual craft — zero unverified numeric claims)
const MotionGraphicStage = ({
  work,
  reduced,
}: {
  work: PersonalWork;
  reduced: boolean;
}) => {
  const id = work.id;

  const scanlineStyle: React.CSSProperties | undefined = reduced
    ? undefined
    : { animation: "gsapScanline 3.4s linear infinite" };

  if (id === "vercel-extension") {
    return (
      <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-blue-950/70 via-[#080c14] to-[#05070b] border border-sky-500/30 overflow-hidden flex items-center justify-between px-4 sm:px-5 my-4 shadow-inner">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {!reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_16px_#38bdf8]"
            style={scanlineStyle}
          />
        )}
        <div className="relative z-10 p-3 rounded-xl bg-black/75 border border-sky-500/35 font-mono text-[10px] space-y-1.5 text-sky-100 shadow-lg">
          <div className="flex items-center gap-1.5 text-sky-300 font-bold">
            <Terminal className="size-3.5" />
            <span>VS CODE</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300">
            <span
              className={`size-1.5 rounded-full bg-emerald-400 ${
                reduced ? "" : "animate-pulse"
              }`}
            />
            <span>DEPLOY: READY</span>
          </div>
          <div className="text-sky-200/80">ENV SYNC: .env.local</div>
          <div className="flex gap-1 pt-0.5">
            {[0.4, 0.9, 0.65, 1, 0.5].map((scale, i) => (
              <span
                key={i}
                className="h-1 flex-1 rounded-full bg-sky-400/70 origin-left"
                style={{
                  transform: `scaleX(${scale})`,
                  animation: reduced
                    ? undefined
                    : `gsapEqualizer ${1.1 + i * 0.2}s ease-in-out infinite`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-center size-16">
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-full border border-dashed border-sky-400/65 ${
              reduced ? "" : "animate-[spin_9s_linear_infinite]"
            }`}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-2 rounded-full border border-blue-500/40 ${
              reduced ? "" : "animate-[spin_14s_linear_infinite_reverse]"
            }`}
          />
          <motion.div
            animate={reduced ? undefined : { scale: [0.94, 1.08, 0.94] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="size-11 rounded-xl bg-sky-500/20 border border-sky-400 flex items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.5)]"
          >
            <svg viewBox="0 0 24 24" className="size-5 fill-white" aria-hidden="true">
              <path d="M12 3L22 21H2L12 3Z" />
            </svg>
          </motion.div>
        </div>
        <div className="relative z-10 hidden sm:flex flex-col items-end gap-1.5 font-mono text-[10px]">
          <span className="px-2.5 py-0.5 rounded bg-sky-500/15 border border-sky-400/35 text-sky-200">
            REST API
          </span>
          <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 font-bold flex items-center gap-1">
            <span
              className={`size-1.5 rounded-full bg-emerald-400 ${
                reduced ? "" : "animate-ping"
              }`}
            />
            MARKETPLACE
          </span>
        </div>
      </div>
    );
  }

  if (id === "carrotkart-live") {
    return (
      <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-emerald-950/70 via-[#060f0b] to-[#040907] border border-emerald-500/30 overflow-hidden flex items-center justify-between px-4 sm:px-5 my-4 shadow-inner">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(16,185,129,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {!reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_16px_#10b981]"
            style={scanlineStyle}
          />
        )}
        <div className="relative z-10 p-3 rounded-xl bg-black/75 border border-emerald-500/35 shadow-lg">
          <div className="flex items-center gap-1.5 mb-2 text-[10px] font-mono text-emerald-300 font-bold">
            <ShoppingBag className="size-3.5" />
            <span>STOREFRONT</span>
          </div>
          <div className="relative flex items-center gap-[2px] h-8 w-20 overflow-hidden">
            {[4, 2, 5, 1, 4, 2, 6, 1, 4, 2, 5, 2, 3, 5].map((w, i) => (
              <div
                key={i}
                style={{ width: `${w}px` }}
                className="h-full bg-emerald-400/85 rounded-[1px]"
              />
            ))}
            {!reduced && (
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 w-0.5 bg-red-400 shadow-[0_0_10px_#f87171]"
                style={{ animation: "gsapBarcodeLaser 1.9s ease-in-out infinite" }}
              />
            )}
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-center size-16">
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-2xl border border-emerald-400/55 ${
              reduced ? "" : "animate-[spin_12s_linear_infinite]"
            }`}
          />
          <motion.div
            animate={
              reduced
                ? undefined
                : { rotateY: [0, 180, 360], y: [-3, 3, -3] }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="size-11 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center shadow-[0_0_24px_rgba(16,185,129,0.5)]"
          >
            <Zap className="size-5 text-emerald-300" />
          </motion.div>
        </div>
        <div className="relative z-10 hidden sm:flex flex-col items-end gap-1.5 font-mono text-[10px]">
          <span className="px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/35 text-emerald-200">
            Shopify Liquid
          </span>
          <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-emerald-100">
            Storefront API
          </span>
        </div>
      </div>
    );
  }

  if (id === "legalassistant-ai") {
    return (
      <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-blue-950/70 via-[#070b16] to-[#05070d] border border-blue-500/30 overflow-hidden flex items-center justify-between px-4 sm:px-5 my-4 shadow-inner">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(59,130,246,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.22) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {!reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_16px_#3b82f6]"
            style={scanlineStyle}
          />
        )}
        <div className="relative z-10 p-3 rounded-xl bg-black/75 border border-blue-500/35 font-mono text-[10px] space-y-1.5 text-blue-100 shadow-lg">
          <div className="flex items-center gap-1.5 text-blue-300 font-bold">
            <ShieldCheck className="size-3.5" />
            <span>POSTGRES RLS</span>
          </div>
          <div className="text-emerald-300">DOCX: TEMPLATED</div>
          <div className="text-blue-200/80">AUTH: SUPABASE JWT</div>
        </div>
        <div className="relative z-10 flex items-center justify-center size-16">
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-full border border-dashed border-blue-400/65 ${
              reduced ? "" : "animate-[spin_10s_linear_infinite]"
            }`}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-2 rounded-full border border-indigo-400/45 ${
              reduced ? "" : "animate-[spin_16s_linear_infinite_reverse]"
            }`}
          />
          <motion.div
            animate={reduced ? undefined : { scale: [0.92, 1.1, 0.92] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="size-11 rounded-xl bg-blue-500/20 border border-blue-400 flex items-center justify-center shadow-[0_0_24px_rgba(59,130,246,0.5)]"
          >
            <FileCode className="size-5 text-blue-300" />
          </motion.div>
        </div>
        <div className="relative z-10 hidden sm:flex flex-col items-end gap-1.5 font-mono text-[10px]">
          <span className="px-2.5 py-0.5 rounded bg-blue-500/15 border border-blue-400/35 text-blue-200">
            React 19 + Vite
          </span>
          <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-blue-100">
            Case Workflows
          </span>
        </div>
      </div>
    );
  }

  if (id === "ai-interview-assistant") {
    return (
      <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-purple-950/70 via-[#0d0818] to-[#07040e] border border-purple-500/30 overflow-hidden flex items-center justify-between px-4 sm:px-5 my-4 shadow-inner">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(168,85,247,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.22) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {!reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-[0_0_16px_#a855f7]"
            style={scanlineStyle}
          />
        )}
        <div className="relative z-10 p-3 rounded-xl bg-black/75 border border-purple-500/35 shadow-lg">
          <div className="flex items-center gap-1.5 mb-2 text-[10px] font-mono text-purple-300 font-bold">
            <Radio className={`size-3.5 ${reduced ? "" : "animate-pulse"}`} />
            <span>VOICE STREAM</span>
          </div>
          <div className="flex items-end gap-1 h-9">
            {[0.35, 0.8, 0.55, 1, 0.45, 0.9, 0.4, 0.85, 0.6, 0.95, 0.5].map(
              (h, i) => (
                <div
                  key={i}
                  className="w-1.5 h-full origin-bottom rounded-full bg-gradient-to-t from-purple-600 via-violet-400 to-cyan-300"
                  style={{
                    transform: `scaleY(${h})`,
                    animation: reduced
                      ? undefined
                      : `gsapEqualizer ${0.75 + (i % 4) * 0.18}s ease-in-out ${
                          i * 0.06
                        }s infinite`,
                  }}
                />
              )
            )}
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-center size-16">
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-full border border-purple-400/65 ${
              reduced ? "" : "animate-[spin_7s_linear_infinite]"
            }`}
            style={{ transform: "rotateX(55deg)" }}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-full border border-cyan-400/55 ${
              reduced ? "" : "animate-[spin_9s_linear_infinite_reverse]"
            }`}
            style={{ transform: "rotateY(55deg)" }}
          />
          <motion.div
            animate={reduced ? undefined : { scale: [0.94, 1.12, 0.94] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="size-11 rounded-xl bg-purple-500/25 border border-purple-400 flex items-center justify-center shadow-[0_0_26px_rgba(168,85,247,0.55)]"
          >
            <Bot className="size-5 text-purple-200" />
          </motion.div>
        </div>
        <div className="relative z-10 hidden sm:flex flex-col items-end gap-1.5 font-mono text-[10px]">
          <span className="px-2.5 py-0.5 rounded bg-purple-500/15 border border-purple-400/35 text-purple-200">
            Next.js + LLM
          </span>
          <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-purple-100">
            Rubric Engine
          </span>
        </div>
      </div>
    );
  }

  if (id === "NavvYug LMS" || id.toLowerCase().includes("navvyug")) {
    return (
      <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-amber-950/70 via-[#140d05] to-[#090602] border border-amber-500/30 overflow-hidden flex items-center justify-between px-4 sm:px-5 my-4 shadow-inner">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(245,158,11,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,158,11,0.22) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        {!reduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_16px_#f59e0b]"
            style={scanlineStyle}
          />
        )}
        <div className="relative z-10 p-2.5 rounded-xl bg-black/75 border border-amber-500/35 shadow-lg">
          <svg className="w-28 h-14" viewBox="0 0 112 52" aria-hidden="true">
            <line x1="12" y1="26" x2="48" y2="10" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="48" y1="10" x2="84" y2="26" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="12" y1="26" x2="48" y2="42" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="48" y1="42" x2="84" y2="26" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="84" y1="26" x2="104" y2="12" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="12" cy="26" r="3.5" fill="#f59e0b" />
            <circle cx="48" cy="10" r="4.5" fill="#fbbf24" />
            <circle cx="48" cy="42" r="3.5" fill="#f59e0b" />
            <circle cx="84" cy="26" r="4.5" fill="#fbbf24" />
            <circle cx="104" cy="12" r="3" fill="#f59e0b" />
            {!reduced && (
              <motion.circle
                r="2.8"
                fill="#ffffff"
                animate={{
                  cx: [12, 48, 84, 104],
                  cy: [26, 10, 26, 12],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
          </svg>
        </div>
        <div className="relative z-10 flex items-center justify-center size-16">
          <div
            aria-hidden="true"
            className={`absolute inset-0 rounded-full border border-dashed border-amber-400/65 ${
              reduced ? "" : "animate-[spin_14s_linear_infinite]"
            }`}
          />
          <motion.div
            animate={reduced ? undefined : { scale: [0.92, 1.08, 0.92] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="size-11 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center shadow-[0_0_24px_rgba(245,158,11,0.5)]"
          >
            <GraduationCap className="size-5 text-amber-200" />
          </motion.div>
        </div>
        <div className="relative z-10 hidden sm:flex flex-col items-end gap-1.5 font-mono text-[10px]">
          <span className="px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/35 text-amber-200">
            Spring Boot 3
          </span>
          <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-amber-100">
            PostgreSQL
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-rose-950/70 via-[#14070b] to-[#090305] border border-rose-500/30 overflow-hidden flex items-center justify-between px-4 sm:px-5 my-4 shadow-inner">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(244,63,94,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,63,94,0.22) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent shadow-[0_0_16px_#f43f5e]"
          style={scanlineStyle}
        />
      )}
      <div className="relative z-10 p-3 rounded-xl bg-black/75 border border-rose-500/35 font-mono text-[10px] space-y-1.5 text-rose-100 shadow-lg">
        <div className="flex items-center gap-1.5 text-rose-300 font-bold">
          <Cpu className="size-3.5" />
          <span>EVENT BUS</span>
        </div>
        <div className="text-rose-200/90">/events/ai_chat</div>
        <div className="flex items-center gap-1.5 text-emerald-300">
          <span
            className={`size-1.5 rounded-full bg-emerald-400 ${
              reduced ? "" : "animate-ping"
            }`}
          />
          <span>RABBITMQ ASYNC</span>
        </div>
      </div>
      <div className="relative z-10 flex items-center justify-center size-16">
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full border border-dashed border-rose-400/65 ${
            reduced ? "" : "animate-[spin_9s_linear_infinite]"
          }`}
        />
        <motion.div
          animate={reduced ? undefined : { scale: [0.92, 1.1, 0.92] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          className="size-11 rounded-xl bg-rose-500/20 border border-rose-400 flex items-center justify-center shadow-[0_0_24px_rgba(244,63,94,0.5)]"
        >
          <Server className="size-5 text-rose-200" />
        </motion.div>
      </div>
      <div className="relative z-10 hidden sm:flex flex-col items-end gap-1.5 font-mono text-[10px]">
        <span className="px-2.5 py-0.5 rounded bg-rose-500/15 border border-rose-400/35 text-rose-200">
          OAuth2 / REST
        </span>
        <span className="px-2.5 py-0.5 rounded bg-white/10 border border-white/15 text-rose-100">
          Microservices
        </span>
      </div>
    </div>
  );
};

const ProjectCard = ({
  work,
  idx,
  reduced,
}: {
  work: PersonalWork;
  idx: number;
  reduced: boolean;
}) => {
  const indexLabel = String(idx + 1).padStart(2, "0");

  return (
    <GsapSpotlightCard
      accentColor={work.accentColor || "#c93a2a"}
      className="gsap-project-card group relative rounded-3xl border border-border/80 bg-card/90 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-md hover:shadow-2xl hover:border-primary/50 transition-all duration-300 w-full"
    >
      <BorderBeam color={work.accentColor || "#c93a2a"} duration={4 + idx * 0.4} />

      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br ${work.gradient} opacity-15 group-hover:opacity-35 transition-opacity duration-500 pointer-events-none`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground tracking-wider uppercase font-semibold">
              {`${indexLabel} // ${work.category}`}
            </span>
            {work.liveUrl && work.liveUrl !== "#" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 px-2 py-0.5 text-[10px] font-mono text-emerald-700 dark:text-emerald-300 font-bold">
                <Radio className="size-2" />
                Live
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 border border-primary/30 px-2 py-0.5 text-[10px] font-mono text-primary font-semibold">
                <Code2 className="size-2.5" />
                Backend
              </span>
            )}
          </div>

          <Link
            href={`/projects/${work.slug}`}
            aria-label={`View case study for ${work.title}`}
            className="h-8 w-8 rounded-full border border-border bg-background/80 flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 group-hover:scale-110 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <h3 className="text-2xl font-bold text-foreground tracking-tight leading-snug">
          <Link
            href={`/projects/${work.slug}`}
            className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            {work.displayName}
          </Link>
        </h3>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          {work.subtitle}
        </p>

        <MotionGraphicStage work={work} reduced={reduced} />

        <p className="text-sm text-muted-foreground leading-relaxed">
          {work.description}
        </p>
      </div>

      <div className="relative z-10 mt-5 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {work.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-muted/70 px-2.5 py-1 text-[11px] font-mono text-foreground border border-border/50 group-hover:border-border transition-colors"
            >
              {tech}
            </span>
          ))}
          {work.techStack.length > 4 && (
            <span className="rounded-full bg-muted/50 px-2 py-1 text-[11px] font-mono text-muted-foreground">
              +{work.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {work.liveUrl && work.liveUrl !== "#" && (
            <a
              href={work.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-mono text-foreground hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{work.id === "vercel-extension" ? "Marketplace" : "Live"}</span>
            </a>
          )}
          <Link
            href={`/projects/${work.slug}`}
            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            <span>Inspect Specs</span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </GsapSpotlightCard>
  );
};

export const SelectedWorks: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filterCategories = [
    "All",
    "Developer Tools",
    "Full-Stack",
    "Generative AI",
    "Production Live",
  ];

  const filteredWorks = PERSONAL_DATA.works.filter((w) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Production Live")
      return w.liveUrl && w.liveUrl !== "#";
    return w.category === activeFilter;
  });

  useGSAP(
    () => {
      if (isReducedMotion) return;

      gsap.from(".gsap-works-line", {
        yPercent: 115,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.to(".gsap-works-watermark", {
        x: 65,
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
      id="works"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-16 bg-background/50 border-t border-border/50 overflow-x-clip scroll-mt-24"
    >
      {/* Drifting editorial watermark */}
      <div
        aria-hidden="true"
        className="gsap-works-watermark pointer-events-none select-none absolute top-12 right-0 text-[15vw] font-black uppercase tracking-tighter text-foreground/[0.025] leading-none whitespace-nowrap"
      >
        SELECTED · WORKS · 2026
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-widest mb-2 font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Shipped Work &amp; Case Studies</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-foreground leading-[0.98]">
              <span className="inline-block overflow-hidden">
                <span className="gsap-works-line inline-block">Featured&nbsp;</span>
              </span>
              <span className="inline-block overflow-hidden">
                <span className="gsap-works-line inline-block bg-gradient-to-r from-primary via-rose-400 to-amber-400 bg-clip-text text-transparent">
                  Projects.
                </span>
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
            Explore projects in the 3D card-dealer deck. Select any project to
            open its full case study.
          </p>
        </div>

        {/* Category Filters (with shared layoutId pill) */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <Filter className="h-3.5 w-3.5 text-muted-foreground mr-1" />
          {filterCategories.map((cat) => {
            const count = PERSONAL_DATA.works.filter((w) => {
              if (cat === "All") return true;
              if (cat === "Production Live")
                return w.liveUrl && w.liveUrl !== "#";
              return w.category === cat;
            }).length;
            const isActive = activeFilter === cat;

            return (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? "text-primary-foreground font-bold"
                    : "border border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-full bg-primary shadow-sm"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={`relative z-10 text-[10px] px-1.5 rounded-full ${
                    isActive
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <CardDeckDealer
          works={filteredWorks}
          renderCard={(work, idx) => (
            <ProjectCard work={work} idx={idx} reduced={isReducedMotion} />
          )}
        />
      </div>
    </section>
  );
};
