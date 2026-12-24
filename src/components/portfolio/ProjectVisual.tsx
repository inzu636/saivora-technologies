import type { ProjectVisualTheme } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  theme: ProjectVisualTheme;
  className?: string;
}

export function ProjectVisual({ theme, className }: ProjectVisualProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden border-b border-[rgba(148,163,184,0.12)] bg-bg-primary",
        className
      )}
      aria-hidden="true"
    >
      {theme === "corporate" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#080D1B] via-[#0E1628] to-[#111D32] p-4">
          <div className="flex items-center justify-between rounded-t-lg border border-[rgba(148,163,184,0.15)] bg-bg-primary/90 px-3 py-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
            </div>
            <div className="h-2 w-24 rounded-full bg-white/10" />
          </div>
          <div className="flex flex-1 flex-col justify-between rounded-b-lg border-x border-b border-[rgba(148,163,184,0.12)] bg-bg-secondary/70 p-4">
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-7 space-y-2.5 pt-2">
                <div className="h-2 w-16 rounded-full bg-sky/70" />
                <div className="h-3.5 w-full rounded bg-white/80" />
                <div className="h-3.5 w-4/5 rounded bg-white/65" />
                <div className="h-2 w-3/4 rounded bg-slate-400/35" />
                <div className="mt-3 flex gap-2">
                  <div className="h-5 w-16 rounded bg-accent" />
                  <div className="h-5 w-14 rounded border border-white/20" />
                </div>
              </div>
              <div className="col-span-5 flex items-center justify-center rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-card p-3">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-sky to-accent opacity-90" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-md border border-[rgba(148,163,184,0.12)] bg-bg-card/80 p-2"
                >
                  <div className="mb-1.5 h-1.5 w-6 rounded bg-sky/70" />
                  <div className="h-1.5 w-full rounded bg-white/15" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {theme === "ecommerce" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#080D1B] via-[#0F1930] to-[#13203A] p-4">
          <div className="mb-3 flex items-center justify-between border-b border-[rgba(148,163,184,0.14)] pb-2">
            <div className="h-2.5 w-20 rounded bg-white/80" />
            <div className="flex gap-2">
              <div className="h-2 w-8 rounded bg-slate-500/50" />
              <div className="h-2 w-8 rounded bg-slate-500/50" />
              <div className="h-4 w-12 rounded-full bg-accent/35" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            {[
              { color: "from-sky/30 to-accent/20", tag: "bg-sky" },
              { color: "from-accent/30 to-sky/20", tag: "bg-accent" },
              { color: "from-sky/25 to-accent/30", tag: "bg-sky" },
            ].map((card, i) => (
              <div
                key={i}
                className="flex flex-col rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-card p-2"
              >
                <div className={`mb-2 flex-1 rounded-md bg-gradient-to-br ${card.color}`} />
                <div className="h-2 w-3/4 rounded bg-white/75" />
                <div className="mt-1.5 flex items-center justify-between">
                  <div className="h-1.5 w-8 rounded bg-slate-400/40" />
                  <div className={`h-2.5 w-2.5 rounded-full ${card.tag}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-primary px-3 py-2">
            <div className="h-2 w-24 rounded bg-white/60" />
            <div className="h-4 w-16 rounded bg-accent" />
          </div>
        </div>
      )}

      {theme === "healthcare" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#080D1B] via-[#0D172B] to-[#11223A] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-sky/20">
                <div className="h-2 w-2 rounded-full bg-sky" />
              </div>
              <div className="h-2.5 w-20 rounded bg-white/75" />
            </div>
            <div className="h-5 w-16 rounded-full border border-sky/35 bg-sky/10" />
          </div>
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-5 space-y-2 rounded-lg border border-[rgba(148,163,184,0.12)] bg-bg-card/85 p-3">
              <div className="h-2 w-14 rounded bg-sky/75" />
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex items-center gap-2 rounded bg-white/[0.04] p-1.5">
                  <div className="h-3.5 w-3.5 rounded-full bg-accent/45" />
                  <div className="h-1.5 flex-1 rounded bg-white/25" />
                </div>
              ))}
            </div>
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-secondary p-3">
              <div className="space-y-1.5">
                <div className="h-2 w-20 rounded bg-white/75" />
                <div className="h-1.5 w-32 rounded bg-slate-500/50" />
              </div>
              <div className="my-2 grid grid-cols-4 gap-1.5">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "h-6 rounded",
                      idx === 2
                        ? "bg-accent"
                        : idx === 5
                        ? "bg-sky/30"
                        : "bg-bg-card border border-[rgba(148,163,184,0.1)]"
                    )}
                  />
                ))}
              </div>
              <div className="h-5 w-full rounded bg-sky/80" />
            </div>
          </div>
        </div>
      )}

      {theme === "education" && (
        <div className="flex h-full w-full bg-gradient-to-br from-[#080D1B] via-[#0E1628] to-[#141E38] p-3.5">
          <div className="mr-3 flex w-14 flex-col gap-2 rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-card p-2">
            <div className="mb-1 h-5 w-full rounded bg-gradient-to-br from-sky to-accent" />
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className={cn(
                  "h-3 w-full rounded",
                  item === 0 ? "bg-accent/45" : "bg-white/10"
                )}
              />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="grid grid-cols-3 gap-2">
              {["bg-accent", "bg-sky", "bg-accent"].map((dot, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-card p-2"
                >
                  <div className={`mb-1.5 h-2 w-2 rounded-full ${dot}`} />
                  <div className="h-2.5 w-10 rounded bg-white/75" />
                  <div className="mt-1 h-1.5 w-14 rounded bg-slate-500/50" />
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-2 rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-secondary p-3">
              {[42, 68, 52, 82, 62, 90, 72].map((h, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end">
                  <div
                    className={cn(
                      "w-full rounded-t",
                      i % 2 === 0 ? "bg-accent/70" : "bg-sky/75"
                    )}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {theme === "realestate" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#080D1B] via-[#0E1628] to-[#132240] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="h-2.5 w-24 rounded bg-white/80" />
            <div className="flex gap-1.5">
              <div className="h-4 w-12 rounded bg-white/10" />
              <div className="h-4 w-12 rounded bg-accent" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-3">
            {["from-sky/30 to-accent/25", "from-accent/30 to-sky/20"].map((grad, idx) => (
              <div
                key={idx}
                className="flex flex-col overflow-hidden rounded-lg border border-[rgba(148,163,184,0.16)] bg-bg-card p-2"
              >
                <div className={`relative flex-1 rounded bg-gradient-to-br ${grad} p-2`}>
                  <div className="flex h-full items-end gap-1">
                    <div className="h-10 w-6 rounded-t bg-bg-primary/80" />
                    <div className="h-14 w-8 rounded-t bg-bg-primary/95" />
                    <div className="h-8 w-5 rounded-t bg-bg-primary/70" />
                  </div>
                </div>
                <div className="mt-2 h-2 w-4/5 rounded bg-white/75" />
                <div className="mt-1 h-1.5 w-1/2 rounded bg-slate-500/50" />
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2 rounded-lg border border-[rgba(148,163,184,0.14)] bg-bg-secondary p-2">
            <div className="h-4 flex-1 rounded bg-white/10" />
            <div className="h-4 w-16 rounded bg-white/10" />
            <div className="h-4 w-14 rounded bg-sky/80" />
          </div>
        </div>
      )}

      {theme === "management" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#080D1B] via-[#0E1628] to-[#151E3B] p-4">
          <div className="mb-3 flex items-center justify-between border-b border-[rgba(148,163,184,0.14)] pb-2">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-accent" />
              <div className="h-2 w-28 rounded bg-white/75" />
            </div>
            <div className="h-4 w-14 rounded bg-sky/25" />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            {[
              { header: "bg-sky/80", cards: 2 },
              { header: "bg-accent/85", cards: 3 },
              { header: "bg-sky/60", cards: 2 },
            ].map((col, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-2 rounded-lg border border-[rgba(148,163,184,0.12)] bg-bg-card/85 p-2"
              >
                <div className={`h-1.5 w-10 rounded-full ${col.header}`} />
                {Array.from({ length: col.cards }).map((_, cIdx) => (
                  <div key={cIdx} className="space-y-1.5 rounded bg-white/[0.06] p-2">
                    <div className="h-1.5 w-full rounded bg-white/65" />
                    <div className="h-1 w-2/3 rounded bg-slate-400/40" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
