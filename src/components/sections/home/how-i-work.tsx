"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Calendar, CheckCircle2, Layers } from "lucide-react";
import { useMotionPreference } from "@/providers/motion-provider";
import { GsapSpotlightCard } from "@/components/common/gsap-primitives";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// TODO: Replace placeholder engagement details and timelines with your confirmed terms.
const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-Scope Build",
    timeline: "Typical: 2–6 weeks [PLACEHOLDER]",
    description:
      "Well-defined Shopify storefront, landing page, or full-stack MVP delivered against an agreed milestone list.",
  },
  {
    title: "Sprint / Retainer",
    timeline: "Typical: Weekly or monthly [PLACEHOLDER]",
    description:
      "Ongoing engineering support for backend APIs, performance cleanup, feature delivery, or AI/MCP tooling.",
  },
  {
    title: "Full-Time Role",
    timeline: "Notice period: [PLACEHOLDER]",
    description:
      "Backend or full-stack software engineering roles focused on Java/Spring Boot, modern web apps, or developer tooling.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Scope & Alignment",
    description:
      "Short call or written brief to confirm goals, constraints, target users, and what 'done' looks like. [PLACEHOLDER]",
  },
  {
    step: "02",
    title: "Plan & Milestones",
    description:
      "Clear breakdown of tasks, deliverables, stack choices, and timeline before writing production code. [PLACEHOLDER]",
  },
  {
    step: "03",
    title: "Build & Check-ins",
    description:
      "Iterative commits with preview deployments so you can inspect progress early and often. [PLACEHOLDER]",
  },
  {
    step: "04",
    title: "Test & Handoff",
    description:
      "Verification across mobile and desktop, deployment, and concise docs so your team can maintain it. [PLACEHOLDER]",
  },
];

export function HowIWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (isReducedMotion) return;

      gsap.from(".gsap-hiw-model", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-hiw-models",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".gsap-hiw-connector", {
        scaleX: 0,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: {
          trigger: ".gsap-hiw-steps",
          start: "top 82%",
          end: "center 55%",
          scrub: 0.35,
        },
      });

      gsap.from(".gsap-hiw-step", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-hiw-steps",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [isReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="how-i-work"
      className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-16 bg-background/60 border-t border-border/50 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-primary font-bold mb-2">
              Collaboration
            </p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground">
              How I{" "}
              <span className="text-muted-foreground font-light">work.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
            Straightforward engagement options, predictable timelines, and a
            four-step delivery flow. Placeholder details marked for editing.
          </p>
        </div>

        {/* Engagement Models & Typical Timelines */}
        <div className="gsap-hiw-models grid grid-cols-1 md:grid-cols-3 gap-6">
          {ENGAGEMENT_MODELS.map((model) => (
            <GsapSpotlightCard
              key={model.title}
              accentColor="#c93a2a"
              tilt={false}
              className="gsap-hiw-model rounded-2xl border border-border bg-card/85 p-6 space-y-3 shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="relative z-10 flex items-center gap-2 text-primary">
                <Layers className="size-4" />
                <h3 className="text-lg font-bold text-foreground">
                  {model.title}
                </h3>
              </div>
              <p className="relative z-10 inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                <Calendar className="size-3.5" />
                {model.timeline}
              </p>
              <p className="relative z-10 text-sm text-muted-foreground leading-relaxed">
                {model.description}
              </p>
            </GsapSpotlightCard>
          ))}
        </div>

        {/* 4-Step Process with GSAP ScrollTrigger Connecting Rail */}
        <div className="gsap-hiw-steps relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-8 right-8 h-[2px] bg-border/60 rounded-full overflow-hidden"
          >
            <div className="gsap-hiw-connector h-full w-full bg-gradient-to-r from-primary via-rose-400 to-amber-400" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="gsap-hiw-step rounded-2xl border border-border/80 bg-card/85 p-5 flex flex-col justify-between gap-3 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center justify-center rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 font-mono text-xs font-bold text-primary">
                      {item.step}
                    </span>
                    <CheckCircle2 className="size-4 text-muted-foreground/60" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowIWorkSection;
