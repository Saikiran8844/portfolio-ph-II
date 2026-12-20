"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { PERSONAL_DATA } from "@/data/resume-data";
import { PUBLIC_TITLE } from "@/lib/constants";
import { useMotionPreference } from "@/providers/motion-provider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const SITEMAP_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#craft" },
  { label: "Projects", href: "/#works" },
  { label: "Services", href: "/#services" },
  { label: "How I work", href: "/#how-i-work" },
  { label: "Blogs", href: "/#blogs" },
  { label: "Contact", href: "/#contact" },
];

export default function CreativeFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const currentYear = new Date().getFullYear();
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setIstTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date())
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      if (isReducedMotion) return;

      gsap.fromTo(
        ".gsap-footer-col",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            once: true,
          },
        }
      );

      gsap.to(".gsap-footer-blob-1", {
        scale: 1.12,
        x: 24,
        duration: 9,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.to(".gsap-footer-blob-2", {
        scale: 1.1,
        x: -24,
        duration: 10,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: footerRef, dependencies: [isReducedMotion] }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: isReducedMotion ? "auto" : "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden bg-background pt-14 pb-8"
    >
      {/* Gradient hairline top border */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
      />

      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Tasteful corner ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="gsap-footer-blob-1 absolute -top-28 left-[12%] h-[320px] w-[320px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="gsap-footer-blob-2 absolute -bottom-28 right-[12%] h-[280px] w-[280px] rounded-full bg-amber-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
        {/* Main balanced 3-column layout */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 items-start">
          {/* Brand Column */}
          <div className="gsap-footer-col md:col-span-5 flex flex-col gap-4">
            <Link
              href="/"
              className="group flex w-fit items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
            >
              <div className="relative size-11 overflow-hidden rounded-xl bg-card border border-primary/35 flex items-center justify-center shadow-[0_0_24px_rgba(201,58,42,0.18)] group-hover:border-primary/70 transition-colors">
                <Image
                  src="/md-red-logo.svg"
                  alt="Saikiran Nannapaneni logo"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
              <div>
                <div className="text-lg font-bold tracking-tight text-foreground leading-tight group-hover:text-primary transition-colors">
                  {PERSONAL_DATA.name}
                </div>
                <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                  Software Engineer II · Thales DIS India
                </div>
              </div>
            </Link>

            <p className="max-w-sm text-muted-foreground text-sm leading-relaxed">
              {PUBLIC_TITLE}
            </p>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="relative flex size-2" aria-hidden="true">
                {!isReducedMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
              </span>
              <span>{PERSONAL_DATA.availability}</span>
            </div>
          </div>

          {/* Balanced 2-Column Sitemap */}
          <div className="gsap-footer-col md:col-span-3">
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-muted-foreground mb-4">
              Navigate
            </h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {SITEMAP_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group w-fit inline-flex items-center gap-1 text-sm text-foreground/85 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="size-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                </Link>
              ))}
            </div>
          </div>

          {/* Connect Actions */}
          <div className="gsap-footer-col md:col-span-4 flex flex-col gap-4">
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Connect
            </h2>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={PERSONAL_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-4 py-2 text-xs font-mono text-foreground hover:border-primary/60 hover:text-primary hover:-translate-y-0.5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Github className="size-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-4 py-2 text-xs font-mono text-foreground hover:border-primary/60 hover:text-primary hover:-translate-y-0.5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Linkedin className="size-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_DATA.socials.resume}
                target="_blank"
                rel="noopener noreferrer"
                download="Saikiran_Nannapaneni_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/15 px-4 py-2 text-xs font-mono font-semibold text-primary hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
              <a
                href={`mailto:${PERSONAL_DATA.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-4 py-2 text-xs font-mono text-foreground hover:border-primary/60 hover:text-primary hover:-translate-y-0.5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Mail className="size-3.5" aria-hidden="true" />
                <span>{PERSONAL_DATA.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Crisp Bottom Meta Bar */}
        <div className="mt-12 pt-6 border-t border-border/70 flex flex-col items-center justify-between gap-4 text-xs font-mono text-muted-foreground md:flex-row">
          <p>
            © {currentYear}{" "}
            <span className="text-foreground/90 font-medium">
              {PERSONAL_DATA.name}
            </span>
            . All rights reserved.
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card/85 backdrop-blur-sm shadow-sm">
            <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>NEW DELHI, IN</span>
            <span className="text-border">·</span>
            <span className="text-foreground font-semibold tabular-nums">
              {istTime ? `${istTime} IST` : "IST (UTC+5:30)"}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/85 px-3.5 py-1.5 text-xs font-mono text-foreground hover:border-primary/60 hover:text-primary transition-all cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Back to top</span>
            <ArrowUp
              className="size-3.5 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
