"use client";

import React from "react";
import { useMotionPreference } from "@/providers/motion-provider";
import { Eye, EyeOff } from "lucide-react";

export const MotionToggle: React.FC<{ className?: string }> = ({
  className = "",
}) => {
  const { isReducedMotion, toggleReducedMotion } = useMotionPreference();

  return (
    <button
      onClick={toggleReducedMotion}
      type="button"
      title={
        isReducedMotion
          ? "Switch to Cinematic Animations (GSAP / 3D)"
          : "Switch to Reduced Motion (A11y Friendly)"
      }
      className={`group relative inline-flex items-center gap-2 rounded-full border border-border bg-card/85 px-3 py-1.5 text-xs font-mono backdrop-blur-md transition-colors hover:border-primary/50 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
      aria-pressed={isReducedMotion}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            isReducedMotion ? "bg-amber-500" : "bg-emerald-500"
          }`}
        />
      </span>

      {isReducedMotion ? (
        <>
          <EyeOff className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
          <span className="text-foreground">Reduced</span>
        </>
      ) : (
        <>
          <Eye className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          <span className="text-foreground">Cinematic</span>
        </>
      )}

      <span className="hidden lg:inline text-[10px] text-muted-foreground border-l border-border pl-1.5 font-mono">
        {isReducedMotion ? "A11y ON" : "Motion ON"}
      </span>
    </button>
  );
};
