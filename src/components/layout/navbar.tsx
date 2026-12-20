"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggleButton } from "./theme-switcher";
import { MotionToggle } from "@/components/ui/motion-toggle";
import { GsapScrollProgressBar } from "@/components/common/gsap-primitives";
import { useMotionPreference } from "@/providers/motion-provider";

const navItems = [
  { name: "ABOUT", href: "/#about", id: "about" },
  { name: "EXPERIENCE", href: "/#craft", id: "craft" },
  { name: "PROJECTS", href: "/#works", id: "works" },
  { name: "SERVICES", href: "/#services", id: "services" },
  { name: "BLOGS", href: "/#blogs", id: "blogs" },
  { name: "CONTACT", href: "/#contact", id: "contact" },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const headerRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");

  useGSAP(
    () => {
      if (isReducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".gsap-nav-brand", { x: -20, opacity: 0, duration: 0.6 })
        .from(
          ".gsap-nav-line",
          { scaleX: 0, transformOrigin: "left center", duration: 0.75 },
          "-=0.45"
        )
        .from(
          ".gsap-nav-item",
          { y: -12, opacity: 0, stagger: 0.05, duration: 0.45 },
          "-=0.5"
        )
        .from(
          ".gsap-nav-controls",
          { scale: 0.9, opacity: 0, duration: 0.4 },
          "-=0.3"
        );
    },
    { scope: headerRef, dependencies: [isReducedMotion] }
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      if (!isHome) return;

      const sectionIds = [
        "about",
        "craft",
        "works",
        "services",
        "blogs",
        "contact",
      ];
      const scrollPosition = window.scrollY + 220;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    setMobileMenuOpen(false);
    if (!isHome) return;

    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      setActiveSection(id);
      element.scrollIntoView({ behavior: isReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/70 py-3 sm:py-3.5 shadow-sm"
          : "bg-background/70 backdrop-blur-md border-b border-border/40 py-3.5 sm:py-4"
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href="/"
          className="gsap-nav-brand text-sm sm:text-base tracking-[0.26em] font-semibold uppercase text-foreground hover:text-primary transition-colors select-none shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          style={{ fontFamily: "var(--font-accent), Georgia, serif" }}
        >
          SAIKIRAN N.
        </Link>

        {/* Draw-in Divider */}
        <div
          aria-hidden="true"
          className="gsap-nav-line hidden lg:block flex-1 h-px bg-border mx-4"
        />

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 shrink-0"
        >
          {navItems.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`gsap-nav-item text-[11px] lg:text-xs font-mono tracking-[0.18em] uppercase transition-colors relative py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded ${
                  isActive
                    ? "text-foreground font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{item.name}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary transition-transform duration-300 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}

          <div className="gsap-nav-controls pl-3 border-l border-border flex items-center gap-2">
            <MotionToggle />
            <ThemeToggleButton variant="rectangle" className="scale-90" />
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <MotionToggle className="scale-90" />
          <ThemeToggleButton variant="rectangle" className="scale-85" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg border border-border bg-card text-foreground hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden w-full bg-background/95 backdrop-blur-xl border-b border-border px-6 py-5 shadow-xl"
        >
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-xs font-mono tracking-[0.2em] uppercase py-2 border-b border-border/50 flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded ${
                  isHome && activeSection === item.id
                    ? "text-foreground font-bold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{item.name}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </nav>
      )}

      {/* GSAP ScrollTrigger Hairline Progress Bar */}
      <GsapScrollProgressBar />
    </header>
  );
};

export default Navbar;
