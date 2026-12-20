"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { PersonalWork } from "@/data/resume-data";
import { useMotionPreference } from "@/providers/motion-provider";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Layers2,
  Shuffle,
} from "lucide-react";

interface CardDeckDealerProps {
  works: PersonalWork[];
  renderCard: (work: PersonalWork, idx: number) => React.ReactNode;
}

export const CardDeckDealer: React.FC<CardDeckDealerProps> = ({
  works,
  renderCard,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [throwDir, setThrowDir] = useState<"forward" | "reverse">("forward");
  const [isShuffling, setIsShuffling] = useState(false);
  const [isDeckHovered, setIsDeckHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const { isReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const touchCapable =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(coarse || touchCapable);
  }, []);

  const enableScrollDeal = !isTouchDevice && !isReducedMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!enableScrollDeal || works.length === 0) return;
    const target = Math.min(
      works.length - 1,
      Math.max(0, Math.floor(progress * works.length))
    );
    if (target !== activeIdx) {
      setThrowDir(target > activeIdx ? "forward" : "reverse");
      setActiveIdx(target);
    }
  });

  useEffect(() => {
    if (activeIdx >= works.length) {
      setActiveIdx(Math.max(0, works.length - 1));
    }
  }, [works.length, activeIdx]);

  // Kinetic 3D riffle shuffle
  const handleRiffleShuffle = useCallback(() => {
    if (isShuffling) return;
    setIsShuffling(true);
    setThrowDir("reverse");
    setTimeout(() => {
      setActiveIdx(0);
      setIsShuffling(false);
    }, 650);
  }, [isShuffling]);

  const dealNext = () => {
    if (activeIdx < works.length - 1) {
      setThrowDir("forward");
      setActiveIdx((prev) => prev + 1);
    } else {
      handleRiffleShuffle();
    }
  };

  const recallPrevious = () => {
    if (activeIdx > 0) {
      setThrowDir("reverse");
      setActiveIdx((prev) => prev - 1);
    }
  };

  if (works.length === 0) return null;

  const activeWork = works[activeIdx] || works[0];
  const remainingInDeck = works.length - 1 - activeIdx;
  const progressPct = works.length > 1 ? (activeIdx + 1) / works.length : 1;

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${enableScrollDeal ? "min-h-[210vh]" : ""}`}
    >
      <div className={enableScrollDeal ? "sticky top-20 sm:top-24 w-full" : "w-full"}>
        {/* Control HUD + Animated Deck Progress Hairline */}
        <div className="relative overflow-hidden flex flex-wrap items-center justify-between gap-4 mb-6 p-4 rounded-2xl border border-border/80 bg-card/80 backdrop-blur-xl shadow-md">
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left"
            animate={{ scaleX: progressPct }}
            transition={{ type: "spring", stiffness: 220, damping: 28 }}
            style={{
              background: `linear-gradient(90deg, ${activeWork.accentColor || "#c93a2a"}, #f87171)`,
            }}
          />

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-xs font-mono text-primary font-bold">
              <Layers2 className="h-3.5 w-3.5" />
              <span>
                DECK: {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(works.length).padStart(2, "0")}
              </span>
            </div>
            <span className="text-xs font-mono text-muted-foreground hidden sm:inline-block">
              {remainingInDeck > 0
                ? `${remainingInDeck} ${remainingInDeck === 1 ? "card" : "cards"} in shoe`
                : "Last card dealt — reset to riffle pack"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRiffleShuffle}
              disabled={isShuffling}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-muted/40 hover:bg-primary/15 hover:text-primary text-xs font-mono text-foreground font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Shuffle className={`h-3.5 w-3.5 ${isShuffling ? "animate-spin" : ""}`} />
              <span>Riffle Reset</span>
            </button>
            <button
              type="button"
              onClick={recallPrevious}
              disabled={activeIdx === 0}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-border bg-muted/40 hover:bg-muted text-xs font-mono font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={dealNext}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>{remainingInDeck > 0 ? "Deal Next" : "Shuffle Again"}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Dealer Arena */}
        <div className="relative w-full rounded-3xl border border-border/80 bg-gradient-to-b from-card/90 via-card/65 to-background/95 p-5 sm:p-8 backdrop-blur-2xl overflow-hidden shadow-2xl">
          {/* Dynamic Radial Table Glow matching Active Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25 transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 65% 45%, ${
                activeWork.accentColor || "#c93a2a"
              } 0%, transparent 62%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Tactile 3D Deck Stack with Fan-on-Hover & Riffle Shuffle */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center p-2">
              <div className="text-center mb-5">
                <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-widest font-semibold">
                  ⌜ Dealer&apos;s Pack ⌝
                </span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {enableScrollDeal
                    ? "Scroll or click stack to toss next card"
                    : "Click stack or Deal Next to toss card"}
                </p>
              </div>

              <button
                type="button"
                onClick={dealNext}
                onMouseEnter={() => setIsDeckHovered(true)}
                onMouseLeave={() => setIsDeckHovered(false)}
                aria-label="Deal next project card"
                style={{ perspective: "1000px" }}
                className="relative w-56 sm:w-64 h-72 sm:h-80 flex items-center justify-center cursor-pointer group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
              >
                {[0, 1, 2, 3, 4].map((offset) => {
                  const cardOffsetIdx = activeIdx + 1 + offset;
                  const exists = cardOffsetIdx < works.length;
                  if (!exists && offset > 0) return null;

                  const baseRot = isReducedMotion
                    ? 0
                    : [-4, 3, -2, 5, -1][offset % 5];
                  const fanSpread =
                    isDeckHovered && !isReducedMotion ? offset * 14 : 0;
                  const fanRot =
                    isDeckHovered && !isReducedMotion
                      ? (offset - 1.5) * 4.5
                      : baseRot;
                  const yOff = offset * -7 - (isDeckHovered ? offset * 3 : 0);
                  const xOff = offset * 3 + fanSpread * 0.45;
                  const cardAccent =
                    (exists && works[cardOffsetIdx]?.accentColor) || "#c93a2a";

                  return (
                    <motion.div
                      key={offset}
                      animate={
                        isShuffling && !isReducedMotion
                          ? {
                              x:
                                offset % 2 === 0
                                  ? [xOff, -56, 20, xOff]
                                  : [xOff, 56, -20, xOff],
                              y: [yOff, yOff - 18, yOff + 6, yOff],
                              rotateZ:
                                offset % 2 === 0
                                  ? [baseRot, -16, 6, baseRot]
                                  : [baseRot, 16, -6, baseRot],
                            }
                          : {
                              x: xOff,
                              y: yOff,
                              rotateZ: fanRot,
                              rotateY:
                                isDeckHovered && !isReducedMotion
                                  ? -6 + offset * 2
                                  : 0,
                            }
                      }
                      transition={
                        isShuffling
                          ? { duration: 0.62, ease: "easeInOut" }
                          : { type: "spring", stiffness: 260, damping: 22 }
                      }
                      className="absolute inset-0 rounded-2xl border-2 bg-gradient-to-br from-card via-card/95 to-background shadow-[0_14px_32px_rgba(0,0,0,0.32)] flex flex-col justify-between p-5 overflow-hidden transition-colors text-left"
                      style={{
                        zIndex: 10 - offset,
                        borderColor:
                          offset === 0 ? `${cardAccent}88` : "var(--border)",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-[0.07] pointer-events-none"
                        style={{
                          backgroundImage: `radial-gradient(circle at 2px 2px, ${cardAccent} 1px, transparent 0)`,
                          backgroundSize: "12px 12px",
                        }}
                      />

                      <div className="relative flex items-center justify-between text-[10px] font-mono font-bold">
                        <span style={{ color: cardAccent }}>
                          #{String(cardOffsetIdx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-muted-foreground">
                          {exists ? "NEXT IN PACK" : "RESET"}
                        </span>
                      </div>

                      <div className="relative flex flex-col items-center justify-center text-center space-y-2.5 px-1">
                        <div
                          className={`w-12 h-12 rounded-full border border-dashed flex items-center justify-center ${
                            isReducedMotion
                              ? ""
                              : "animate-[spin_18s_linear_infinite]"
                          }`}
                          style={{ borderColor: cardAccent, color: cardAccent }}
                        >
                          <Layers className="size-5" />
                        </div>
                        <span className="text-xs font-mono font-bold text-foreground leading-snug">
                          {exists
                            ? works[cardOffsetIdx]?.displayName
                            : "SHUFFLE & RESTART"}
                        </span>
                      </div>

                      <div className="relative flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                        <span>SAIKIRAN N.</span>
                        <span style={{ color: cardAccent }} className="font-bold">
                          TOSS →
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </button>
            </div>

            {/* Right Column: True 3D Arc-Tossed Active Card */}
            <div
              className="lg:col-span-8 flex flex-col items-center justify-center"
              style={{ perspective: "1400px" }}
            >
              <div className="w-full relative min-h-[440px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWork.id}
                    initial={
                      isReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: throwDir === "forward" ? -210 : 210,
                            y: throwDir === "forward" ? -55 : 40,
                            rotateY: throwDir === "forward" ? -24 : 24,
                            rotateX: 10,
                            rotateZ: throwDir === "forward" ? -10 : 10,
                            scale: 0.84,
                            filter: "blur(3px)",
                          }
                    }
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotateY: 0,
                      rotateX: 0,
                      rotateZ: 0,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    exit={
                      isReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: throwDir === "forward" ? 210 : -210,
                            y: throwDir === "forward" ? 35 : -45,
                            rotateY: throwDir === "forward" ? 22 : -22,
                            rotateX: -8,
                            rotateZ: throwDir === "forward" ? 9 : -9,
                            scale: 0.86,
                            filter: "blur(3px)",
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 22,
                      mass: 0.85,
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="w-full"
                  >
                    {renderCard(activeWork, activeIdx)}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Quick Navigation Tray with shared layoutId indicator */}
              <div className="w-full mt-6 flex flex-wrap items-center justify-center gap-2">
                {works.map((w, i) => {
                  const isCurrent = i === activeIdx;
                  return (
                    <button
                      type="button"
                      key={w.id}
                      onClick={() => {
                        setThrowDir(i > activeIdx ? "forward" : "reverse");
                        setActiveIdx(i);
                      }}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isCurrent
                          ? "text-primary-foreground font-bold"
                          : "border border-border bg-card/80 text-muted-foreground hover:text-foreground hover:border-primary/50"
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="deck-active-chip"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/25"
                        />
                      )}
                      <span className="relative z-10 text-[10px] opacity-80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="relative z-10">{w.displayName}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardDeckDealer;
