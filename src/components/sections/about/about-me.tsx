"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Download,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { PERSONAL_DATA } from "@/data/resume-data";
import { PUBLIC_TITLE } from "@/lib/constants";
import { useMotionPreference } from "@/providers/motion-provider";
import {
  BorderBeam,
  GsapSpotlightCard,
} from "@/components/common/gsap-primitives";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const HeroThreeCanvas = dynamic(
  () =>
    import("@/components/sections/hero/hero-three-canvas").then(
      (m) => m.HeroThreeCanvas
    ),
  { ssr: false }
);

const AboutMe = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const [enableThree, setEnableThree] = useState(false);

  // Load Three.js backdrop on desktop idle so mobile stays crisp and fast
  useEffect(() => {
    if (isReducedMotion || typeof window === "undefined") {
      setEnableThree(false);
      return;
    }
    const isDesktop = window.innerWidth >= 768;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isDesktop || !isFinePointer) return;

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setEnableThree(true));
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(() => setEnableThree(true), 450);
    return () => globalThis.clearTimeout(timer);
  }, [isReducedMotion]);

  // Showcase GSAP hero choreography + subtle scroll parallax
  useGSAP(
    () => {
      if (isReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".gsap-hero-top", {
        y: -16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
      })
        .from(
          ".gsap-hero-badge",
          { x: -24, opacity: 0, duration: 0.65 },
          "-=0.4"
        )
        .from(
          ".gsap-hero-line",
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.85,
            stagger: 0.09,
          },
          "-=0.45"
        )
        .from(
          ".gsap-hero-fade",
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
          },
          "-=0.45"
        )
        .from(
          ".gsap-hero-portrait",
          {
            clipPath: "inset(100% 0% 0% 0% round 24px)",
            scale: 1.06,
            opacity: 0,
            duration: 0.95,
            ease: "power3.inOut",
          },
          "-=0.85"
        );

      // Gentle continuous ambient float on portrait
      gsap.to(".gsap-hero-float", {
        y: -8,
        duration: 3.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Subtle scrubbed parallax depth as user scrolls away from hero
      gsap.to(".gsap-hero-parallax", {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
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
      id="home"
      className="relative min-h-[92vh] w-full overflow-hidden flex flex-col justify-between pt-24 pb-12 px-4 sm:px-8 lg:px-16 bg-background"
    >
      {/* Subtle 3D WebGL backdrop — desktop idle-loaded, skipped on mobile & reduced motion */}
      {enableThree && <HeroThreeCanvas />}

      {/* Atmospheric vignette for strong text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-radial from-primary/12 via-background/55 to-background pointer-events-none"
      />

      {/* Top Strip: Availability & Social Links */}
      <div className="relative z-10 flex flex-wrap items-center justify-between w-full max-w-7xl mx-auto pt-2 gap-3">
        <div className="gsap-hero-top inline-flex items-center gap-2 rounded-full border border-border bg-card/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-mono text-foreground shadow-sm">
          <span className="relative flex size-2" aria-hidden="true">
            {!isReducedMotion && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
          </span>
          <span className="font-semibold">{PERSONAL_DATA.availability}</span>
          <span className="text-muted-foreground hidden sm:inline-flex items-center gap-1">
            · <MapPin className="size-3" /> {PERSONAL_DATA.location} (IST)
          </span>
        </div>

        <div className="gsap-hero-top flex items-center gap-2 text-xs font-mono">
          <a
            href={PERSONAL_DATA.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card/85 hover:bg-muted text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Github className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href={PERSONAL_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card/85 hover:bg-muted text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Linkedin className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
          <a
            href={PERSONAL_DATA.socials.resume}
            target="_blank"
            rel="noopener noreferrer"
            download="Saikiran_Nannapaneni_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-primary/50 bg-primary/15 hover:bg-primary hover:text-primary-foreground text-primary font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="gsap-hero-parallax relative z-10 max-w-7xl mx-auto w-full my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <p className="gsap-hero-badge inline-flex items-center rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5 text-xs font-mono text-primary font-bold tracking-wide">
            {PERSONAL_DATA.name} · {PUBLIC_TITLE}
          </p>

          {/* Clip-masked multi-line GSAP headline reveal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.08]">
            <span className="block overflow-hidden">
              <span className="gsap-hero-line block">
                I build reliable backends,
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="gsap-hero-line block bg-gradient-to-r from-primary via-rose-400 to-amber-400 bg-clip-text text-transparent">
                fast Shopify stores,
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="gsap-hero-line block">
                and practical AI tools.
              </span>
            </span>
          </h1>

          <p className="gsap-hero-fade text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            <span className="text-foreground font-semibold">
              Software Engineer II at Thales DIS India (Apr 2023 – Present)
            </span>{" "}
            building enterprise Java/Spring Boot microservices, SSO security,
            Kubernetes automation, and Generative AI tooling — plus freelance
            Shopify storefronts and full-stack web apps.
          </p>

          {/* Verified Thales impact proof strip (from resume PDF) */}
          <div className="gsap-hero-fade grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-2xl">
            {[
              { value: "10,000+", label: "Daily API reqs (p95 <200ms)" },
              { value: "−35%", label: "License provisioning time" },
              { value: "30→75%", label: "Test coverage (150 services)" },
              { value: "99.9%", label: "Prod availability (GKE)" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border/80 bg-card/80 backdrop-blur-sm px-3 py-2.5"
              >
                <div className="text-base sm:text-lg font-black text-foreground leading-tight">
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground leading-snug mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="gsap-hero-fade flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#works"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 hover:scale-[1.02] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span>View projects</span>
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>


          </div>

          <div className="gsap-hero-fade flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-muted-foreground">
            <Link
              href="#craft"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors underline underline-offset-4 decoration-border hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <span>Hiring? See experience</span>
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-1 hover:text-primary transition-colors underline underline-offset-4 decoration-border hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              <span>Need a Shopify/full-stack build? See services</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Column: Cinematic 3D Tilt Portrait with BorderBeam & Scanline */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
          <div className="gsap-hero-float w-full max-w-[340px] sm:max-w-[380px]">
            <GsapSpotlightCard
              accentColor="#c93a2a"
              className="gsap-hero-portrait group relative w-full aspect-[3/4] rounded-3xl overflow-hidden border border-border bg-card shadow-2xl"
            >
              <BorderBeam color="#c93a2a" duration={4.5} />

              {!isReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/80 to-transparent shadow-[0_0_16px_rgba(201,58,42,0.85)] z-20"
                  style={{ animation: "gsapScanline 4.5s linear infinite" }}
                />
              )}

              <Image
                src="/profile.jpg"
                alt="Portrait of Saikiran Nannapaneni, Software Engineer"
                fill
                priority
                sizes="(max-width: 1024px) 340px, 380px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="absolute top-3 left-3 text-[10px] font-mono text-white/75 z-10 select-none"
              >
                ⌜ [DEV.ID // IST]
              </div>
              <div
                aria-hidden="true"
                className="absolute top-3 right-3 text-[10px] font-mono text-white/75 z-10 select-none"
              >
                ⌝
              </div>
              <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 p-4 text-white z-10">
                <div className="font-bold text-base">{PERSONAL_DATA.name}</div>
                <div className="text-xs font-mono text-emerald-300 mt-0.5">
                  Software Engineer II · Thales DIS India
                </div>
                <div className="text-[11px] font-mono text-white/80 mt-0.5 leading-snug">
                  {PUBLIC_TITLE}
                </div>
              </div>
            </GsapSpotlightCard>
          </div>
        </div>
      </div>

      {/* Bottom Cue */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-4 border-t border-border/50 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
        <span>Java · Spring Boot · Shopify Liquid · React / Next.js · MCP</span>
        <a
          href="#about"
          className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          About &amp; skills ↓
        </a>
      </div>
    </section>
  );
};

export default AboutMe;
