import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { BreadcrumbItem } from "@/types";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHero({
  eyebrow,
  title,
  description,
  align = "left",
  breadcrumbs,
}: PageHeroProps) {
  const isCenter = align === "center";

  return (
    <section className="bg-hero-atmosphere relative border-b border-[rgba(148,163,184,0.15)] pt-28 pb-14 sm:pt-32 sm:pb-18">
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
          isCenter && "text-center"
        )}
      >
        <div className={cn("max-w-3xl", isCenter && "mx-auto")}>
          {breadcrumbs && breadcrumbs.length > 0 && !isCenter ? (
            <Breadcrumbs items={breadcrumbs} />
          ) : null}
          <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.28)] bg-sky/[0.08] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-ink-light sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
