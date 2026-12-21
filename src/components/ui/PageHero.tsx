import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}

export function PageHero({ eyebrow, title, description, align = "left" }: PageHeroProps) {
  const isCenter = align === "center";

  return (
    <section className="bg-navy-grid border-b border-white/10">
      <div
        className={cn(
          "mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8",
          isCenter && "text-center"
        )}
      >
        <div className={cn("max-w-3xl", isCenter && "mx-auto")}>
          <span className="inline-flex items-center gap-2 rounded-full border border-teal/35 bg-teal/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#75E8DF]">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-pearl sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
