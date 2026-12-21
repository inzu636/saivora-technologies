import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
            isDark
              ? "border-teal/35 bg-teal/10 text-[#66E1D8]"
              : "border-border-soft bg-pearl text-teal-dark"
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl",
          isDark ? "text-pearl" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-[17px]",
            isDark ? "text-slate-300" : "text-muted"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
