"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PERSONAL_DATA } from "@/data/resume-data";
import { useMotionPreference } from "@/providers/motion-provider";
import { GsapSpotlightCard } from "@/components/common/gsap-primitives";
import {
  Bot,
  Clock,
  Code2,
  GraduationCap,
  MapPin,
  Server,
  ShoppingBag,
  Wrench,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const SKILL_ICON_MAP: Record<string, React.ReactNode> = {
  Server: <Server className="size-4 text-primary" />,
  Code: <Code2 className="size-4 text-primary" />,
  ShoppingBag: <ShoppingBag className="size-4 text-primary" />,
  Bot: <Bot className="size-4 text-primary" />,
  Wrench: <Wrench className="size-4 text-primary" />,
};

export function AboutOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (isReducedMotion) return;

      gsap.from(".gsap-about-left", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".gsap-skill-card", {
        y: 30,
        scale: 0.96,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-skills-grid",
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
      id="about"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-16 bg-background border-t border-border/50 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Bio, Education & Availability */}
          <div className="lg:col-span-5 space-y-6">
            <div className="gsap-about-left">
              <p className="text-xs font-mono uppercase tracking-widest text-primary font-bold mb-2">
                About
              </p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                A short intro.
              </h2>
            </div>

            <p className="gsap-about-left text-sm sm:text-base text-muted-foreground leading-relaxed">
              {PERSONAL_DATA.about}
            </p>

            {/* Availability & Timezone */}
            <div className="gsap-about-left rounded-2xl border border-border bg-card/85 p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
                <span className="size-2 rounded-full bg-emerald-500" />
                <span>{PERSONAL_DATA.availability}</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {PERSONAL_DATA.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" />
                  {PERSONAL_DATA.timezone}
                </span>
              </div>
            </div>

            {/* Education */}
            <div className="gsap-about-left rounded-2xl border border-border bg-card/85 p-5 space-y-2.5 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                <GraduationCap className="size-4 text-primary" />
                <span>Education</span>
              </div>
              <p className="text-sm font-medium text-foreground leading-snug">
                {PERSONAL_DATA.education}
              </p>
              <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
                {PERSONAL_DATA.educationHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="gsap-about-left flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-muted-foreground uppercase tracking-wider mr-1">
                Languages:
              </span>
              {PERSONAL_DATA.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-full border border-border bg-card/85 px-3 py-1 text-foreground"
                >
                  {lang.name}{" "}
                  <span className="text-muted-foreground">({lang.level})</span>
                </span>
              ))}
            </div>
          </div>

          {/* Compact Grouped Skills Grid with GSAP Spotlight */}
          <div className="lg:col-span-7">
            <div className="mb-5">
              <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground font-semibold">
                Skills by Area
              </p>
            </div>

            <div className="gsap-skills-grid grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERSONAL_DATA.skills.map((group) => (
                <GsapSpotlightCard
                  key={group.category}
                  accentColor="#c93a2a"
                  tilt={false}
                  className="gsap-skill-card rounded-2xl border border-border bg-card/85 p-5 space-y-3 shadow-sm hover:border-primary/40 transition-colors"
                >
                  <div className="relative z-10 flex items-center gap-2">
                    {SKILL_ICON_MAP[group.iconName] || (
                      <Code2 className="size-4 text-primary" />
                    )}
                    <h3 className="text-sm font-bold text-foreground tracking-tight">
                      {group.category}
                    </h3>
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border/70 bg-muted/60 px-2.5 py-1 text-[11px] font-mono text-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GsapSpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutOverview;
