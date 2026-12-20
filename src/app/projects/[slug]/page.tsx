import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, ImageIcon } from "lucide-react";
import { PERSONAL_DATA, getWorkBySlug } from "@/data/resume-data";
import { NUMERIC_CLAIMS } from "@/data/claims";
import { generateMetadata as buildSeoMetadata, mergeKeywords } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PERSONAL_DATA.works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    return buildSeoMetadata({
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
      url: `/projects/${slug}`,
    });
  }

  return buildSeoMetadata({
    title: `${work.title} — Case Study`,
    description: work.subtitle + ". " + work.description,
    url: `/projects/${work.slug}`,
    keywords: mergeKeywords([...work.techStack, work.category, "Case Study"]),
  });
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const verifiedResults = work.verifiedClaimIds
    .map((id) => NUMERIC_CLAIMS[id])
    .filter((claim) => claim && claim.verified);

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-28 pb-20 px-4 sm:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Back Link */}
        <Link
          href="/#works"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to projects</span>
        </Link>

        {/* Header */}
        <header className="space-y-4 border-b border-border pb-8">
          <p className="text-xs font-mono uppercase tracking-widest text-primary font-bold">
            Case Study // {work.category}
          </p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-tight">
            {work.title}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {work.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {work.liveUrl && work.liveUrl !== "#" && (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-mono font-bold text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>
                  {work.id === "vercel-extension"
                    ? "VS Code Marketplace"
                    : "Live Site"}
                </span>
                <ExternalLink className="size-3.5" />
              </a>
            )}
            {work.githubUrl && work.githubUrl !== "#" && (
              <a
                href={work.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-mono font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Github className="size-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </header>

        {/* Overview & Role */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card/80 p-6 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
              Problem
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {work.problem}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card/80 p-6 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
              My Role
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {work.role}
            </p>
          </div>
        </section>

        {/* Stack */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
            Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {work.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-mono text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Approach */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
            Approach
          </h2>
          <ol className="space-y-3">
            {work.approach.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card/70 p-5 text-sm text-foreground leading-relaxed"
              >
                <span className="font-mono text-xs font-bold text-primary shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Results (verified numbers only) */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
            Result
          </h2>
          {verifiedResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {verifiedResults.map((claim) => (
                <div
                  key={claim.id}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="text-3xl font-black text-foreground">
                    {claim.value}
                  </div>
                  <div className="text-xs font-mono text-muted-foreground mt-1">
                    {claim.label}
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground/80 mt-2">
                    Source: {claim.source}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground">
              TODO: Add verified outcome metrics (with sources) in{" "}
              <code className="font-mono text-foreground">src/data/claims.ts</code>{" "}
              and link their IDs in{" "}
              <code className="font-mono text-foreground">verifiedClaimIds</code>.
              Unverified numbers are intentionally omitted here.
            </div>
          )}
        </section>

        {/* Screenshots (Placeholder Slots) */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
            Screenshots
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {work.screenshots.map((shot, idx) => (
              <figure
                key={idx}
                className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 flex flex-col items-center justify-center text-center min-h-[200px] gap-3"
              >
                {shot.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full h-auto rounded-lg border border-border"
                  />
                ) : (
                  <ImageIcon className="size-8 text-muted-foreground" aria-hidden="true" />
                )}
                <figcaption className="text-xs font-mono text-muted-foreground">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
