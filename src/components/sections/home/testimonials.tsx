"use client";

import React, { useState } from "react";
import { userData, UserData } from "@/data/user-data";
import { useMotionPreference } from "@/providers/motion-provider";
import { Star } from "lucide-react";

interface TestimonialsProps {
  items?: UserData[];
}

/**
 * Enterprise-grade continuous marquee testimonial rail.
 *
 * Shows a single gliding line with names & ratings; hovering or focusing any
 * item pauses the ticker and reveals a floating tooltip with the full quote.
 * Returns null when there are 0 verified items so no placeholders are shown.
 */
export const Testimonials = ({ items = userData }: TestimonialsProps) => {
  const { isReducedMotion } = useMotionPreference();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  if (!items || items.length === 0) {
    return null;
  }

  // Duplicate list once for a seamless infinite CSS marquee loop
  const trackItems = isReducedMotion
    ? items.map((item, idx) => ({ item, key: `${item.id}-${idx}` }))
    : [
        ...items.map((item, idx) => ({ item, key: `a-${item.id}-${idx}` })),
        ...items.map((item, idx) => ({ item, key: `b-${item.id}-${idx}` })),
      ];

  const durationSec = Math.max(22, items.length * 6);

  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="relative w-full py-14 sm:py-20 bg-background border-y border-border/60 scroll-mt-24 overflow-visible"
    >
      {/* Minimal Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          <p className="text-xs font-mono uppercase tracking-widest text-primary font-bold">
            Endorsements &amp; Reviews
          </p>
        </div>
        <span className="text-[11px] font-mono text-muted-foreground">
          Hover or focus a name to read the review
        </span>
      </div>

      {/* Continuous Marquee Rail with Edge Fades */}
      <div
        className="relative w-full overflow-x-clip overflow-y-visible pt-2 pb-4"
        onPointerEnter={() => setIsPaused(true)}
        onPointerLeave={() => {
          setIsPaused(false);
          setActiveKey(null);
        }}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setIsPaused(false);
            setActiveKey(null);
          }
        }}
      >
        {/* Left & Right fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-background to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-background to-transparent z-20"
        />

        {/* Continuous horizontal track */}
        <div
          className={`flex items-center gap-8 sm:gap-12 w-max px-8 ${
            isReducedMotion ? "flex-wrap w-full justify-center" : ""
          }`}
          style={
            isReducedMotion
              ? undefined
              : {
                  animation: `marquee ${durationSec}s linear infinite`,
                  animationPlayState: isPaused ? "paused" : "running",
                  ["--gap" as string]: "3rem",
                }
          }
        >
          {trackItems.map(({ item, key }) => {
            const isOpen = activeKey === key;
            const ratingValue =
              typeof item.rating === "number" ? item.rating : null;

            return (
              <div
                key={key}
                className="relative flex items-center gap-8 sm:gap-12 shrink-0"
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveKey(key)}
                  onMouseLeave={() => setActiveKey(null)}
                  onFocus={() => setActiveKey(key)}
                  onBlur={() => setActiveKey(null)}
                  onClick={() =>
                    setActiveKey((prev) => (prev === key ? null : key))
                  }
                  aria-expanded={isOpen}
                  className="group relative inline-flex items-center gap-3 py-2 px-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg transition-colors"
                >
                  {/* Name & optional company */}
                  <span className="text-base sm:text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                    {item.name}
                  </span>

                  {item.company && (
                    <span className="text-xs font-mono text-muted-foreground whitespace-nowrap hidden sm:inline">
                      {item.company}
                    </span>
                  )}

                  {/* Compact Star Rating */}
                  {ratingValue !== null && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-mono font-bold text-foreground shrink-0"
                      aria-label={`${ratingValue} out of 5 stars`}
                    >
                      <Star
                        className="size-3 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                      <span>{ratingValue.toFixed(1)}</span>
                    </span>
                  )}

                  {/* Floating Quote Tooltip on Hover / Focus */}
                  {isOpen && (
                    <div
                      role="tooltip"
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 w-72 sm:w-80 rounded-2xl border border-border bg-popover/95 backdrop-blur-xl p-4 shadow-2xl text-left pointer-events-none"
                    >
                      <p className="text-xs sm:text-sm text-popover-foreground leading-relaxed whitespace-normal">
                        &ldquo;{item.message}&rdquo;
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-border/60 flex items-center justify-between gap-2 text-[11px] font-mono">
                        <div className="truncate">
                          <span className="font-bold text-foreground">
                            {item.name}
                          </span>
                          <span className="text-muted-foreground">
                            {" "}
                            · {item.role}
                          </span>
                        </div>
                        {item.project && (
                          <span className="text-primary shrink-0">
                            {item.project}
                          </span>
                        )}
                      </div>
                      {/* Caret */}
                      <span
                        aria-hidden="true"
                        className="absolute top-full left-1/2 -translate-x-1/2 -mt-px size-2.5 rotate-45 border-r border-b border-border bg-popover"
                      />
                    </div>
                  )}
                </button>

                {/* Minimal separator dot */}
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-border shrink-0"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
