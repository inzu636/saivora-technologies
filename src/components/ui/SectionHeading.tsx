import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div className={cn("max-w-2xl", isCenter && "mx-auto text-center", className)}>
      {eyebrow ? (
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgba(56,189,248,0.28)] bg-sky/[0.08] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-bold leading-[1.12] tracking-tight text-ink-light sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
