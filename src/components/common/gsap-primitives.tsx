"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotionPreference } from "@/providers/motion-provider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * Hairline GPU-composited scroll progress indicator driven by GSAP ScrollTrigger.
 * Renders a crisp 2px scaleX bar along the bottom edge of the navbar.
 */
export const GsapScrollProgressBar: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const barRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useMotionPreference();

  useGSAP(
    () => {
      if (!barRef.current || isReducedMotion) return;

      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        }
      );
    },
    { dependencies: [isReducedMotion] }
  );

  if (isReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent overflow-hidden ${className}`}
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-primary via-rose-400 to-amber-400"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
};

/**
 * Subtle mouse-tracking radial spotlight border wrapper for showcase cards.
 */
export const GsapSpotlightCard: React.FC<{
  children: React.ReactNode;
  accentColor?: string;
  className?: string;
  tilt?: boolean;
}> = ({ children, accentColor = "#c93a2a", className = "", tilt = true }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { isReducedMotion } = useMotionPreference();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card || isReducedMotion) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (glowRef.current) {
      glowRef.current.style.opacity = "1";
      glowRef.current.style.background = `radial-gradient(380px circle at ${x}px ${y}px, ${accentColor}26, transparent 60%)`;
    }

    if (tilt) {
      const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 5;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;
      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 1000,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (glowRef.current) glowRef.current.style.opacity = "0";
    if (!card || isReducedMotion || !tilt) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 z-0"
      />
      {children}
    </div>
  );
};

/**
 * Traveling SVG perimeter border beam — crisp GPU stroke-dashoffset animation.
 */
export const BorderBeam: React.FC<{
  color?: string;
  duration?: number;
  className?: string;
}> = ({ color = "#c93a2a", duration = 4.5, className = "" }) => {
  const { isReducedMotion } = useMotionPreference();
  const gradId = React.useId();

  if (isReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20 ${className}`}
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" fill="none">
        <rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="23"
          stroke={`url(#${gradId})`}
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="18 82"
          className="opacity-65 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            animation: `gsapBorderBeam ${duration}s linear infinite`,
          }}
        />
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="50%" stopColor="#f87171" stopOpacity="0.85" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
