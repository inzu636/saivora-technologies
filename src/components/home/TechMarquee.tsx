import { getEnabledExpertise } from "@/config/site";

export function TechMarquee() {
  const technologies = getEnabledExpertise();
  // Duplicate once for seamless CSS marquee loop
  const track = [...technologies, ...technologies];

  return (
    <section
      aria-label="Technologies we work with"
      className="border-b border-[rgba(148,163,184,0.12)] bg-bg-secondary py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-dim">
          Modern Stack &amp; Technologies We Engineer With
        </p>
      </div>

      {/* Horizontal scrolling marquee with edge fades (pauses on hover, stops under reduced motion) */}
      <div className="marquee-wrapper relative mx-auto max-w-7xl overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg-secondary to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg-secondary to-transparent sm:w-28"
        />

        <div className="animate-marquee flex w-max items-center gap-3.5 px-4">
          {track.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              aria-hidden={index >= technologies.length}
              className="flex shrink-0 items-center gap-2.5 rounded-xl border border-[rgba(148,163,184,0.14)] bg-bg-card/85 px-4 py-2.5 transition-colors hover:border-accent/45"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky to-accent"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-ink-light">{tech.name}</span>
              <span className="text-[11px] text-ink-dim">{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
