"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ShoppingBag,
  Bot,
  Share2,
  Briefcase,
  GitBranch,
  Server,
  Smartphone,
  Sparkles,
  Shield,
  Gauge,
  Cpu,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { VISIBLE_SERVICES, ServiceItem } from "@/data/services-data";
import { useMotionPreference } from "@/providers/motion-provider";
import CollabModal from "@/components/sections/home/collab-modal";

const padIndex = (index: number) => String(index + 1).padStart(2, "0");

const ServiceMotif = ({
  type,
  color,
  isActive,
  reduced,
}: {
  type: ServiceItem["motifType"];
  color: string;
  isActive: boolean;
  reduced: boolean;
}) => {
  const spinClass = reduced ? "" : "animate-[spin_14s_linear_infinite]";

  if (type === "planetary-orb") {
    return (
      <div className="relative w-14 h-14 rounded-full flex items-center justify-center my-auto">
        <div
          aria-hidden="true"
          className={`absolute -inset-1 rounded-full border border-dashed opacity-60 ${spinClass}`}
          style={{ borderColor: color }}
        />
        <div
          className="relative w-12 h-12 rounded-full"
          style={{
            background: `radial-gradient(circle at 38% 32%, #fff 0%, ${color} 42%, #000 92%)`,
            boxShadow: isActive
              ? `0 0 24px ${color}99, inset 0 0 12px ${color}`
              : `0 0 12px ${color}55`,
          }}
        />
      </div>
    );
  }

  if (type === "synaptic-ai") {
    return (
      <div className="relative w-14 h-14 flex items-center justify-center my-auto">
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full border border-dashed ${spinClass}`}
          style={{
            background: `radial-gradient(circle, ${color}33 0%, transparent 72%)`,
            borderColor: color,
          }}
        />
        <Bot className="size-6 relative z-10" style={{ color }} />
      </div>
    );
  }

  if (type === "cart-core") {
    return (
      <div className="relative w-14 h-14 flex items-center justify-center my-auto">
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-xl border border-dashed opacity-60 ${
            reduced ? "" : "animate-[spin_18s_linear_infinite]"
          }`}
          style={{ borderColor: color }}
        />
        <div
          className="relative w-12 h-12 rounded-xl flex items-center justify-center border bg-muted/70 dark:bg-black/45"
          style={{
            borderColor: color,
            boxShadow: isActive ? `0 0 20px ${color}66` : `0 0 8px ${color}25`,
          }}
        >
          <ShoppingBag className="size-6" style={{ color }} />
        </div>
      </div>
    );
  }

  if (type === "cloud-cube") {
    return (
      <div className="relative w-14 h-14 flex items-center justify-center my-auto">
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full border border-dashed opacity-50 ${spinClass}`}
          style={{ borderColor: color }}
        />
        <div
          className="relative w-12 h-12 rounded-xl flex items-center justify-center border bg-muted/70 dark:bg-black/50"
          style={{
            borderColor: color,
            boxShadow: isActive ? `0 0 20px ${color}66` : `0 0 8px ${color}25`,
          }}
        >
          <Server className="size-6" style={{ color }} />
        </div>
      </div>
    );
  }

  if (type === "speed-gauge") {
    return (
      <div className="relative w-14 h-14 flex items-center justify-center my-auto">
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full border border-dashed opacity-65 ${
            reduced ? "" : "animate-[spin_10s_linear_infinite]"
          }`}
          style={{ borderColor: color }}
        />
        <div
          className="relative w-12 h-12 rounded-full flex items-center justify-center border bg-muted/70 dark:bg-black/45"
          style={{
            borderColor: color,
            boxShadow: isActive ? `0 0 20px ${color}66` : `0 0 8px ${color}25`,
          }}
        >
          <Gauge className="size-6" style={{ color }} />
        </div>
      </div>
    );
  }

  const icons: Record<string, React.ReactNode> = {
    "mobius-loop": <Sparkles className="size-6" style={{ color }} />,
    "network-bridge": <Share2 className="size-6" style={{ color }} />,
    "cipher-matrix": <Shield className="size-6" style={{ color }} />,
    "mobile-wireframe": <Smartphone className="size-6" style={{ color }} />,
    "git-branch": <GitBranch className="size-6" style={{ color }} />,
    "radar-shield": <Briefcase className="size-6" style={{ color }} />,
  };

  return icons[type] || <Cpu className="size-6" style={{ color }} />;
};

export const ServicesSection: React.FC = () => {
  const { isReducedMotion } = useMotionPreference();
  const [currentAngle, setCurrentAngle] = useState(0);
  const [hoveredCardIdx, setHoveredCardIdx] = useState<number | null>(null);
  const [isStageHovered, setIsStageHovered] = useState(false);
  const [isCollabOpen, setIsCollabOpen] = useState(false);
  const [ellipseSize, setEllipseSize] = useState({ rx: 380, rz: 165 });
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);

  const services = VISIBLE_SERVICES;
  const total = services.length;
  const angleStep = 360 / total;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setEllipseSize({ rx: 145, rz: 85 });
      } else if (window.innerWidth < 1024) {
        setEllipseSize({ rx: 270, rz: 130 });
      } else {
        setEllipseSize({ rx: 380, rz: 165 });
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Derived directly during render — avoids setState-inside-useEffect loop
  const normalizedAngle = ((-currentAngle % 360) + 360) % 360;
  const selectedIdx = Math.round(normalizedAngle / angleStep) % total;

  // Smooth continuous auto-rotation; pauses on hover, drag, focus, or reduced motion
  useEffect(() => {
    if (isReducedMotion || isStageHovered) return;

    const degPerSecond = 9;
    const intervalMs = 32;
    const step = (degPerSecond * intervalMs) / 1000;

    const timer = globalThis.setInterval(() => {
      if (!isDraggingRef.current) {
        setCurrentAngle((prev) => prev - step);
      }
    }, intervalMs);

    return () => globalThis.clearInterval(timer);
  }, [isReducedMotion, isStageHovered]);

  const selectCard = (index: number) => {
    const targetAngle = -index * angleStep;
    let diff = (targetAngle - currentAngle) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    setCurrentAngle((prev) => prev + diff);
  };

  const nextCard = () => selectCard((selectedIdx + 1) % total);
  const prevCard = () => selectCard((selectedIdx - 1 + total) % total);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    startAngleRef.current = currentAngle;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const delta = e.clientX - startXRef.current;
    setCurrentAngle(startAngleRef.current + delta * 0.25);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const normalized = ((-currentAngle % 360) + 360) % 360;
    const closestIdx = Math.round(normalized / angleStep) % total;
    selectCard(closestIdx);
  };

  const activeService = services[selectedIdx] || services[0];

  return (
    <section
      id="services"
      className="relative w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-16 bg-background text-foreground overflow-hidden transition-colors duration-300 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-25 dark:opacity-15 [background-image:linear-gradient(to_right,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.06)_1px,transparent_1px)] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]"
        style={{ backgroundSize: "60px 60px" }}
      />

      {/* Ambient color halo synced to active service */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[280px] rounded-full blur-[130px] opacity-25 pointer-events-none transition-colors duration-700"
        style={{ background: activeService.color }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-widest mb-2 font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Capabilities Backed by Shipped Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground">
              Services{" "}
              <span className="text-muted-foreground font-light">
                &amp; Solutions.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-xs font-mono text-muted-foreground leading-relaxed">
            Drag, click any card, or use the controls to rotate through five
            focused services backed by production work.
          </p>
        </div>

        {/* 3D Elliptical Carousel Stage */}
        <div
          className="relative w-full h-[360px] sm:h-[390px] flex items-center justify-center cursor-grab active:cursor-grabbing my-2 overflow-hidden"
          onPointerEnter={() => setIsStageHovered(true)}
          onPointerLeave={() => {
            setIsStageHovered(false);
            setHoveredCardIdx(null);
          }}
          onFocusCapture={() => setIsStageHovered(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setIsStageHovered(false);
            }
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            perspective: "1200px",
            perspectiveOrigin: "50% 50%",
          }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            {services.map((service, idx) => {
              const angle = idx * angleStep + currentAngle;
              const rad = (angle * Math.PI) / 180;
              const x = ellipseSize.rx * Math.sin(rad);
              const z = ellipseSize.rz * Math.cos(rad);
              const cardAngleY =
                -Math.atan2(
                  ellipseSize.rx * Math.sin(rad),
                  ellipseSize.rz * Math.cos(rad)
                ) *
                (180 / Math.PI);

              const normalized = ((angle % 360) + 360) % 360;
              const diff = normalized > 180 ? normalized - 360 : normalized;
              const isFront = Math.abs(diff) < 20;
              const zRatio = (z + ellipseSize.rz) / (2 * ellipseSize.rz);
              const scale = 0.78 + 0.25 * zRatio;
              const opacity = Math.max(0.28, 0.35 + 0.65 * zRatio);
              const isWave = hoveredCardIdx === idx && !isReducedMotion;

              return (
                <button
                  type="button"
                  key={service.id}
                  onMouseEnter={() => setHoveredCardIdx(idx)}
                  onMouseLeave={() => setHoveredCardIdx(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectCard(idx);
                  }}
                  className={`absolute w-40 sm:w-48 h-56 sm:h-64 cursor-pointer text-left p-4 flex flex-col justify-between bg-card/95 border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isWave ? "" : "rounded-2xl"
                  }`}
                  style={{
                    transform: `translate3d(${x.toFixed(1)}px, ${
                      isWave ? "-10px" : "0px"
                    }, ${z.toFixed(1)}px) rotateY(${cardAngleY.toFixed(
                      1
                    )}deg) scale(${(scale * (isWave ? 1.06 : 1)).toFixed(3)})`,
                    zIndex: Math.round(500 + z),
                    opacity,
                    borderColor:
                      isWave || isFront ? service.color : `${service.color}55`,
                    boxShadow: isWave
                      ? `0 0 36px ${service.color}aa, inset 0 0 18px ${service.color}33`
                      : isFront
                      ? `0 0 24px ${service.color}66`
                      : "0 6px 18px rgba(0,0,0,0.08)",
                    animation: isWave
                      ? "gsapWaveMorph 3s ease-in-out infinite"
                      : undefined,
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-muted-foreground font-bold">
                      {service.code}
                    </span>
                    <span className="font-bold text-foreground">
                      {padIndex(idx)}
                    </span>
                  </div>
                  <div className="flex items-center justify-center flex-1">
                    <ServiceMotif
                      type={service.motifType}
                      color={service.color}
                      isActive={isFront || isWave}
                      reduced={isReducedMotion}
                    />
                  </div>
                  <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold text-foreground leading-snug">
                      {service.title}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 shrink-0"
                      style={{ color: service.color }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Active Service Info & Controls */}
        <div className="pt-5 border-t border-border flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
              {activeService.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {activeService.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={prevCard}
              aria-label="Previous service"
              className="p-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="size-4" />
            </button>
            <span className="font-mono text-xs text-muted-foreground px-2">
              {padIndex(selectedIdx)} / {padIndex(total - 1)}
            </span>
            <button
              type="button"
              onClick={nextCard}
              aria-label="Next service"
              className="p-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsCollabOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold bg-primary text-primary-foreground cursor-pointer hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>Inquire Service</span>
              <ArrowUpRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      <CollabModal
        isOpen={isCollabOpen}
        onClose={() => setIsCollabOpen(false)}
      />
    </section>
  );
};

export default ServicesSection;
