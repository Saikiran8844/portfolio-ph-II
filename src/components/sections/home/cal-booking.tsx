"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { useMotionPreference } from "@/providers/motion-provider";
import CollabModal from "./collab-modal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// ── 3D Rotating Canvas Globe ───────────────────────────────────────────────────
const GlobeCanvas = ({ reduced }: { reduced: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const size = 260;
    const dpr =
      typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;

    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const points: { lat: number; lon: number }[] = [];
    for (let i = 0; i < 56; i++) {
      points.push({
        lat: (i / 56 - 0.5) * Math.PI * 0.8,
        lon: (i * 2.39996) % (Math.PI * 2),
      });
    }

    const draw = (rotation: number) => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const R = 112;
      const tilt = 0.22;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      const grad = ctx.createRadialGradient(cx - 35, cy - 40, 15, cx, cy, R);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.68, "#f1f5f9");
      grad.addColorStop(1, "#cbd5e1");
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = "rgba(15, 23, 42, 0.16)";
      ctx.lineWidth = 1;
      for (const lat of [-0.65, -0.35, 0, 0.35, 0.65]) {
        const rLat = R * Math.cos(lat);
        const yLat = cy - R * Math.sin(lat) * Math.cos(tilt);
        ctx.beginPath();
        ctx.ellipse(cx, yLat, rLat, rLat * Math.sin(tilt) * 0.85, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = 0; i < 8; i++) {
        const mAngle = rotation + (i * Math.PI) / 8;
        ctx.strokeStyle =
          Math.sin(mAngle) > 0
            ? "rgba(15, 23, 42, 0.24)"
            : "rgba(15, 23, 42, 0.08)";
        ctx.lineWidth = Math.sin(mAngle) > 0 ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.max(Math.abs(Math.cos(mAngle)) * R, 1), R, tilt, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (const pt of points) {
        const lon = pt.lon + rotation;
        const x3D = R * Math.cos(pt.lat) * Math.sin(lon);
        const y3D = -R * Math.sin(pt.lat);
        const z3D = R * Math.cos(pt.lat) * Math.cos(lon);
        const x2D = cx + x3D;
        const y2D = cy + y3D * Math.cos(tilt) + z3D * Math.sin(tilt);
        const zRot = z3D * Math.cos(tilt) - y3D * Math.sin(tilt);

        if (zRot > 0) {
          ctx.fillStyle = `rgba(15, 23, 42, ${0.2 + (zRot / R) * 0.65})`;
          ctx.beginPath();
          ctx.arc(x2D, y2D, 1 + (zRot / R) * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const rimGrad = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R);
      rimGrad.addColorStop(0, "rgba(0,0,0,0)");
      rimGrad.addColorStop(1, "rgba(0,0,0,0.22)");
      ctx.fillStyle = rimGrad;
      ctx.fill();

      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    if (reduced) {
      draw(0.4);
      return;
    }

    const render = () => {
      draw(performance.now() * 0.00085);
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="size-full pointer-events-none"
    />
  );
};

const FRACTURE_CLIP_TOP =
  "polygon(0% 0%, 100% 0%, 100% 50%, 88% 47%, 76% 53%, 62% 46%, 50% 54%, 38% 46%, 24% 53%, 12% 47%, 0% 50%)";
const FRACTURE_CLIP_BOTTOM =
  "polygon(0% 50%, 12% 47%, 24% 53%, 38% 46%, 50% 54%, 62% 46%, 76% 53%, 88% 47%, 100% 50%, 100% 100%, 0% 100%)";
const FRACTURE_SVG_PATH =
  "M 0 130 L 31.2 122.2 L 62.4 137.8 L 98.8 119.6 L 130 140.4 L 161.2 119.6 L 197.6 137.8 L 228.8 122.2 L 260 130";

const BreakingGlobe: React.FC<{
  reduced: boolean;
  onBookCall: () => void;
  onEmailClick: () => void;
}> = ({ reduced, onBookCall, onEmailClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isSplit, setIsSplit] = useState(false);
  const [hoveredHalf, setHoveredHalf] = useState<"call" | "email" | null>(null);

  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 180, damping: 18, mass: 0.1 });
  const springY = useSpring(magY, { stiffness: 180, damping: 18, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    magX.set((e.clientX - (rect.left + rect.width / 2)) * 0.18);
    magY.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  };

  const handleMouseLeave = () => {
    magX.set(0);
    magY.set(0);
    setIsSplit(false);
    setHoveredHalf(null);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsSplit(true)}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={() => setIsSplit(true)}
      onBlurCapture={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node)) {
          setIsSplit(false);
        }
      }}
      style={reduced ? undefined : { x: springX, y: springY }}
      className="relative size-60 sm:size-68 md:size-72 flex items-center justify-center select-none"
    >
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div
          className={`absolute inset-0 rounded-full border border-dashed border-foreground/25 ${
            reduced
              ? ""
              : isSplit
              ? "animate-[spin_6s_linear_infinite]"
              : "animate-[spin_22s_linear_infinite]"
          }`}
        />
        <div
          className={`absolute inset-0 ${
            reduced
              ? ""
              : isSplit
              ? "animate-[spin_4s_linear_infinite]"
              : "animate-[spin_12s_linear_infinite]"
          }`}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 size-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(201,58,42,0.7)]" />
        </div>
      </div>

      <AnimatePresence>
        {isSplit && !reduced && (
          <motion.svg
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: [0, 1, 0.75], scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-hidden="true"
            className="absolute w-56 h-12 pointer-events-none z-40"
            viewBox="0 0 260 50"
          >
            <path
              d="M 10 25 L 45 16 L 80 32 L 115 18 L 150 30 L 185 20 L 250 25"
              fill="none"
              stroke="#c93a2a"
              strokeWidth="3.5"
            />
          </motion.svg>
        )}
      </AnimatePresence>

      <div className="relative size-48 sm:size-56 md:size-60 z-30 flex items-center justify-center">
        {/* Top half: Book a 30-min call */}
        <motion.button
          type="button"
          onClick={onBookCall}
          onMouseEnter={() => setHoveredHalf("call")}
          onMouseLeave={() => setHoveredHalf(null)}
          animate={{
            y: isSplit ? -42 : 0,
            rotate: isSplit && !reduced ? -2.5 : 0,
            scale: isSplit && hoveredHalf === "call" ? 1.05 : 1,
          }}
          transition={{ type: "spring", stiffness: 340, damping: 24 }}
          style={{ clipPath: FRACTURE_CLIP_TOP }}
          className="absolute inset-0 size-full overflow-hidden shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="absolute inset-0 size-full">
            <GlobeCanvas reduced={reduced} />
          </div>
          <div
            className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-150 ${
              isSplit ? "opacity-0" : "opacity-100"
            }`}
          >
            <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Let&apos;s Talk
            </span>
          </div>
          <div
            className={`absolute inset-0 transition-all duration-200 flex flex-col items-center justify-start pt-6 sm:pt-7 px-4 ${
              isSplit ? "opacity-100" : "opacity-0"
            } ${
              hoveredHalf === "call"
                ? "bg-[#c93a2a] text-white"
                : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black uppercase tracking-tight">
              <CalendarDays className="size-3.5 sm:size-4" />
              <span>Book a 30-min call</span>
              <ArrowUpRight className="size-3" />
            </div>
          </div>
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full pointer-events-none"
            viewBox="0 0 260 260"
            preserveAspectRatio="none"
          >
            <path
              d={FRACTURE_SVG_PATH}
              fill="none"
              stroke="#c93a2a"
              strokeWidth={isSplit ? 2.5 : 1}
              opacity={isSplit ? 0.9 : 0.25}
            />
          </svg>
        </motion.button>

        {/* Bottom half: Email me */}
        <motion.button
          type="button"
          onClick={onEmailClick}
          onMouseEnter={() => setHoveredHalf("email")}
          onMouseLeave={() => setHoveredHalf(null)}
          animate={{
            y: isSplit ? 42 : 0,
            rotate: isSplit && !reduced ? 2.5 : 0,
            scale: isSplit && hoveredHalf === "email" ? 1.05 : 1,
          }}
          transition={{ type: "spring", stiffness: 340, damping: 24 }}
          style={{ clipPath: FRACTURE_CLIP_BOTTOM }}
          className="absolute inset-0 size-full overflow-hidden shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="absolute inset-0 size-full">
            <GlobeCanvas reduced={reduced} />
          </div>
          <div
            className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-150 ${
              isSplit ? "opacity-0" : "opacity-100"
            }`}
          >
            <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Let&apos;s Talk
            </span>
          </div>
          <div
            className={`absolute inset-0 transition-all duration-200 flex flex-col items-center justify-end pb-6 sm:pb-7 px-4 ${
              isSplit ? "opacity-100" : "opacity-0"
            } ${
              hoveredHalf === "email"
                ? "bg-[#c93a2a] text-white"
                : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black uppercase tracking-tight">
              <Mail className="size-3.5 sm:size-4" />
              <span>Email me</span>
              <ArrowUpRight className="size-3" />
            </div>
          </div>
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full pointer-events-none"
            viewBox="0 0 260 260"
            preserveAspectRatio="none"
          >
            <path
              d={FRACTURE_SVG_PATH}
              fill="none"
              stroke="#c93a2a"
              strokeWidth={isSplit ? 2.5 : 1}
              opacity={isSplit ? 0.9 : 0.25}
            />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
};

// ── Main Contact Section: Reuses the existing CollabModal ─────────────────────
export const CalBooking = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { isReducedMotion } = useMotionPreference();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"call" | "email">("call");

  const openCollab = (nextMode: "call" | "email") => {
    setModalMode(nextMode);
    setModalOpen(true);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "#contact-form");
    }
  };

  // Auto-open CollabModal when visiting /#contact-form directly
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#contact-form") {
        setModalOpen(true);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useGSAP(
    () => {
      if (isReducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
        defaults: { ease: "power4.out" },
      });

      tl.from(".gsap-contact-line", {
        yPercent: 115,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
      }).from(
        ".gsap-contact-item",
        {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
        },
        "-=0.45"
      );

      gsap.to(".gsap-contact-orb", {
        x: 36,
        y: -24,
        scale: 1.08,
        duration: 6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: sectionRef, dependencies: [isReducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="w-full py-20 sm:py-28 px-4 sm:px-8 lg:px-16 relative bg-background text-foreground border-t border-border/50 scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="gsap-contact-orb pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-primary/15 blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 sm:gap-16">
        <div className="w-full lg:w-auto text-left space-y-6">
          <div>
            <p className="gsap-contact-item text-xs font-mono uppercase tracking-widest text-primary font-bold mb-2">
              Contact
            </p>
            <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-foreground leading-[0.9]">
              <span className="block overflow-hidden">
                <span className="gsap-contact-line block">Let&apos;s make</span>
              </span>
              <span className="block overflow-hidden">
                <span className="gsap-contact-line block text-primary">
                  waves.
                </span>
              </span>
            </h2>
          </div>

          <p className="gsap-contact-item text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
            Available for backend/full-stack roles, Shopify builds, and AI/MCP
            tooling projects. Click below or split the globe to book a call or
            send an email.
          </p>

          <div className="gsap-contact-item flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openCollab("call")}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 hover:scale-[1.02] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <CalendarDays className="size-4" />
              <span>Book a 30-min call</span>
            </button>

            <button
              type="button"
              onClick={() => openCollab("email")}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Mail className="size-4" />
              <span>Email me</span>
            </button>
          </div>
        </div>

        <div className="gsap-contact-item flex items-center justify-center lg:justify-end">
          <BreakingGlobe
            reduced={isReducedMotion}
            onBookCall={() => openCollab("call")}
            onEmailClick={() => openCollab("email")}
          />
        </div>
      </div>

      {/* Existing CollabModal reused for both Book Call (with calendar) & Email Me */}
      <CollabModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          if (typeof window !== "undefined" && window.location.hash === "#contact-form") {
            window.history.replaceState(null, "", "#contact");
          }
        }}
        initialMode={modalMode}
      />
    </section>
  );
};

export default CalBooking;
