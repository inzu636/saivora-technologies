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
        "relative aspect-[16/10] w-full overflow-hidden bg-navy",
        className
      )}
      aria-hidden="true"
    >
      {theme === "corporate" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#14243A] via-[#1B3150] to-[#11404D] p-4">
          <div className="flex items-center justify-between rounded-t-lg border border-white/10 bg-[#0F1C2E]/90 px-3 py-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-teal/80" />
              <span className="h-2 w-2 rounded-full bg-blue/80" />
              <span className="h-2 w-2 rounded-full bg-purple/80" />
            </div>
            <div className="h-2 w-24 rounded-full bg-white/15" />
          </div>
          <div className="flex flex-1 flex-col justify-between rounded-b-lg border-x border-b border-white/10 bg-white/[0.04] p-4">
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-7 space-y-2.5 pt-2">
                <div className="h-2 w-16 rounded-full bg-teal/70" />
                <div className="h-3.5 w-full rounded bg-white/85" />
                <div className="h-3.5 w-4/5 rounded bg-white/75" />
                <div className="h-2 w-3/4 rounded bg-slate-300/40" />
                <div className="mt-3 flex gap-2">
                  <div className="h-5 w-16 rounded bg-teal" />
                  <div className="h-5 w-14 rounded border border-white/25" />
                </div>
              </div>
              <div className="col-span-5 flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-3">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-teal via-blue to-purple opacity-85" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-md border border-white/10 bg-white/6 p-2">
                  <div className="mb-1.5 h-2 w-6 rounded bg-teal/60" />
                  <div className="h-1.5 w-full rounded bg-white/25" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {theme === "ecommerce" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#F4F7FA] via-[#FFFFFF] to-[#E9F0FC] p-4">
          <div className="mb-3 flex items-center justify-between border-b border-border-soft pb-2">
            <div className="h-2.5 w-20 rounded bg-navy" />
            <div className="flex gap-2">
              <div className="h-2 w-8 rounded bg-slate-300" />
              <div className="h-2 w-8 rounded bg-slate-300" />
              <div className="h-5 w-12 rounded-full bg-blue/15" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            {[
              { color: "from-teal/25 to-blue/25", tag: "bg-teal" },
              { color: "from-blue/25 to-purple/25", tag: "bg-blue" },
              { color: "from-purple/25 to-teal/25", tag: "bg-purple" },
            ].map((card, i) => (
              <div
                key={i}
                className="flex flex-col rounded-lg border border-border-soft bg-white p-2 shadow-sm"
              >
                <div className={`mb-2 flex-1 rounded-md bg-gradient-to-br ${card.color}`} />
                <div className="h-2 w-3/4 rounded bg-navy/80" />
                <div className="mt-1.5 flex items-center justify-between">
                  <div className="h-1.5 w-8 rounded bg-slate-300" />
                  <div className={`h-3 w-3 rounded-full ${card.tag}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-lg bg-navy px-3 py-2">
            <div className="h-2 w-24 rounded bg-white/75" />
            <div className="h-4 w-16 rounded bg-teal" />
          </div>
        </div>
      )}

      {theme === "healthcare" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#0F2A36] via-[#14243A] to-[#1A3548] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-teal/25">
                <div className="h-2.5 w-2.5 rounded-full bg-teal" />
              </div>
              <div className="h-2.5 w-20 rounded bg-white/80" />
            </div>
            <div className="h-5 w-16 rounded-full border border-teal/40 bg-teal/15" />
          </div>
          <div className="grid flex-1 grid-cols-12 gap-3">
            <div className="col-span-5 space-y-2 rounded-lg border border-white/10 bg-white/6 p-3">
              <div className="h-2 w-14 rounded bg-teal/70" />
              {[0, 1, 2, 3].map((row) => (
                <div key={row} className="flex items-center gap-2 rounded bg-white/6 p-1.5">
                  <div className="h-4 w-4 rounded-full bg-teal/35" />
                  <div className="h-1.5 flex-1 rounded bg-white/35" />
                </div>
              ))}
            </div>
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-white/95 p-3">
              <div className="space-y-1.5">
                <div className="h-2 w-20 rounded bg-navy/80" />
                <div className="h-1.5 w-32 rounded bg-slate-300" />
              </div>
              <div className="grid grid-cols-4 gap-1.5 my-2">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "h-6 rounded",
                      idx === 2 ? "bg-teal" : idx === 5 ? "bg-blue/20" : "bg-surface"
                    )}
                  />
                ))}
              </div>
              <div className="h-5 w-full rounded bg-navy" />
            </div>
          </div>
        </div>
      )}

      {theme === "education" && (
        <div className="flex h-full w-full bg-gradient-to-br from-[#F4F7FA] to-[#EDEAFD] p-3.5">
          <div className="mr-3 flex w-14 flex-col gap-2 rounded-lg bg-navy p-2">
            <div className="mb-1 h-6 w-full rounded bg-gradient-to-br from-teal to-purple" />
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className={cn(
                  "h-3 w-full rounded",
                  item === 0 ? "bg-white/30" : "bg-white/10"
                )}
              />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="grid grid-cols-3 gap-2">
              {["bg-purple", "bg-blue", "bg-teal"].map((dot, idx) => (
                <div key={idx} className="rounded-lg border border-border-soft bg-white p-2">
                  <div className={`mb-1.5 h-2 w-2 rounded-full ${dot}`} />
                  <div className="h-2.5 w-10 rounded bg-navy/85" />
                  <div className="mt-1 h-1.5 w-14 rounded bg-slate-300" />
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-2 rounded-lg border border-border-soft bg-white p-3">
              {[42, 68, 52, 82, 62, 90, 72].map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center justify-end h-full">
                  <div
                    className={cn(
                      "w-full rounded-t",
                      i % 3 === 0 ? "bg-purple/75" : i % 3 === 1 ? "bg-blue/75" : "bg-teal/80"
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
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#14243A] via-[#1B3455] to-[#1D3E78] p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="h-2.5 w-24 rounded bg-white/85" />
            <div className="flex gap-1.5">
              <div className="h-4 w-12 rounded bg-white/15" />
              <div className="h-4 w-12 rounded bg-blue" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-3">
            {[
              "from-blue/40 to-teal/30",
              "from-purple/40 to-blue/30",
            ].map((grad, idx) => (
              <div
                key={idx}
                className="flex flex-col overflow-hidden rounded-lg border border-white/12 bg-white/95 p-2"
              >
                <div className={`relative flex-1 rounded bg-gradient-to-br ${grad} p-2`}>
                  <div className="flex h-full items-end gap-1">
                    <div className="h-10 w-6 rounded-t bg-navy/75" />
                    <div className="h-14 w-8 rounded-t bg-navy/90" />
                    <div className="h-8 w-5 rounded-t bg-navy/65" />
                  </div>
                </div>
                <div className="mt-2 h-2 w-4/5 rounded bg-navy/85" />
                <div className="mt-1 h-1.5 w-1/2 rounded bg-slate-300" />
              </div>
            ))}
          </div>
          <div className="mt-3 flex gap-2 rounded-lg border border-white/15 bg-white/10 p-2 backdrop-blur-sm">
            <div className="h-4 flex-1 rounded bg-white/15" />
            <div className="h-4 w-16 rounded bg-white/15" />
            <div className="h-4 w-14 rounded bg-teal" />
          </div>
        </div>
      )}

      {theme === "management" && (
        <div className="flex h-full w-full flex-col bg-gradient-to-br from-[#0F1B2C] via-[#14243A] to-[#24204D] p-4">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-purple" />
              <div className="h-2 w-28 rounded bg-white/75" />
            </div>
            <div className="h-4 w-14 rounded bg-teal/25" />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2.5">
            {[
              { header: "bg-blue/80", cards: 2 },
              { header: "bg-purple/80", cards: 3 },
              { header: "bg-teal/85", cards: 2 },
            ].map((col, idx) => (
              <div key={idx} className="flex flex-col gap-2 rounded-lg border border-white/10 bg-white/5 p-2">
                <div className={`h-1.5 w-10 rounded-full ${col.header}`} />
                {Array.from({ length: col.cards }).map((_, cIdx) => (
                  <div key={cIdx} className="space-y-1.5 rounded bg-white/10 p-2">
                    <div className="h-1.5 w-full rounded bg-white/70" />
                    <div className="h-1 w-2/3 rounded bg-slate-300/45" />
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
