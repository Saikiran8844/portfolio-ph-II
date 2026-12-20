"use client";

import React, { useState, useRef } from "react";
import dynamic from "next/dynamic";
import { BLOGS_DATA, BlogPost } from "@/data/blogs-data";
import { BlogReaderModal } from "./blog-reader-modal";
import { AllArticlesModal } from "./all-articles-modal";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

const CurvedRibbonCarousel = dynamic(
  () => import("./curved-ribbon-carousel"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[460px] flex items-center justify-center text-xs font-mono text-muted-foreground">
        Loading 3D ribbon view...
      </div>
    ),
  }
);

export const BlogsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [activeRibbonPost, setActiveRibbonPost] = useState<BlogPost>(
    BLOGS_DATA[0]
  );
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);

  const totalEssays = BLOGS_DATA.length;

  const handleOpenPost = (post: BlogPost) => {
    setActivePost(post);
    setIsReaderOpen(true);
  };

  return (
    <section
      id="blogs"
      ref={sectionRef}
      className="relative flex w-full flex-col justify-between py-16 sm:py-24 overflow-hidden scroll-mt-24 bg-background text-foreground transition-colors duration-300"
    >
      {/* Header Bar (constrained for clean alignment) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium uppercase tracking-wider bg-foreground/5 text-foreground border border-border mb-3">
            <Sparkles className="w-3 h-3 text-primary" />
            Writing &amp; Notes
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground">
            Technical{" "}
            <span className="text-muted-foreground font-light">Essays.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground leading-relaxed">
            Notes, explorations, and interface experiments I share openly as
            part of my engineering practice.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsArchiveOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono text-muted-foreground hover:text-foreground bg-card border border-border transition-colors cursor-pointer w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>
            {totalEssays} {totalEssays === 1 ? "Essay" : "Essays"}
          </span>
        </button>
      </div>

      {/* Full-Bleed Edge-to-Edge 3D Ribbon (no rounded box or side padding) */}
      <div className="relative w-full py-6 my-2 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col justify-between px-4 sm:px-10 py-6 overflow-hidden select-none opacity-[0.08] dark:opacity-[0.12]"
        >
          <div className="text-right text-6xl sm:text-8xl lg:text-[9vw] font-black uppercase tracking-tighter text-foreground leading-none">
            {activeRibbonPost.category}
          </div>
          <div className="text-left text-6xl sm:text-8xl lg:text-[9vw] font-black uppercase tracking-tighter text-foreground leading-none">
            {activeRibbonPost.tags[0] || "ESSAYS"}
          </div>
        </div>
        <div className="relative z-10 w-full">
          <CurvedRibbonCarousel
            posts={BLOGS_DATA}
            onSelectPost={handleOpenPost}
            onActiveItemChange={setActiveRibbonPost}
          />
        </div>
      </div>

      {/* Bottom Action Bar (constrained for clean alignment) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 mt-6 pt-5 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-muted-foreground">
          {totalEssays} essays in rotation. Metrics without a verified source
          are marked illustrative.
        </p>

        <button
          type="button"
          onClick={() => setIsArchiveOpen(true)}
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-mono tracking-wider uppercase font-semibold text-foreground hover:text-primary transition-colors cursor-pointer border-b border-foreground/60 pb-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>Search &amp; Filter All ({totalEssays})</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <BlogReaderModal
        post={activePost}
        isOpen={isReaderOpen}
        onClose={() => setIsReaderOpen(false)}
      />

      <AllArticlesModal
        posts={BLOGS_DATA}
        isOpen={isArchiveOpen}
        onClose={() => setIsArchiveOpen(false)}
        onSelectPost={handleOpenPost}
      />
    </section>
  );
};

export default BlogsSection;
