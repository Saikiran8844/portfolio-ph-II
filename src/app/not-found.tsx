import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] w-full flex flex-col items-center justify-center px-6 py-24 text-center bg-background text-foreground">
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-mono text-primary font-bold mb-6">
        <Compass className="size-3.5" />
        <span>404 // PAGE NOT FOUND</span>
      </div>

      <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-foreground mb-4">
        Lost route.
      </h1>

      <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed mb-8">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
        Head back home or browse the featured projects.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/#works"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>View Projects</span>
        </Link>
      </div>
    </div>
  );
}
