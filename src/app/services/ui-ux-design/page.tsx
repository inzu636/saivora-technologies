import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { getServiceById } from "@/config/services";

const service = getServiceById("ui-ux-design");

export const metadata: Metadata = {
  title: service.title,
  description: service.shortDescription,
  alternates: { canonical: service.href },
};

const tokens = [
  { name: "Primary BG", hex: "#080D1B" },
  { name: "Card Surface", hex: "#111E33" },
  { name: "Primary Accent", hex: "#6366F1" },
  { name: "Secondary Accent", hex: "#38BDF8" },
  { name: "Highlight", hex: "#A5B4FC" },
];

export default function UiUxDesignPage() {
  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.fullDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Live Design System Specimen */}
      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="gradient-border-panel p-7 sm:p-8">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky">
                  Design System Specimen
                </div>
                <p className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink-light sm:text-4xl">
                  Space Grotesk + Inter Hierarchy
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Clear spacing scales, accessible contrast ratios, and reusable component
                  tokens keep every screen cohesive and effortless to read.
                </p>
                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {tokens.map((t) => (
                    <div key={t.hex} className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-bg-secondary p-2.5">
                      <div className="h-10 w-full rounded-lg border border-white/10" style={{ backgroundColor: t.hex }} />
                      <div className="mt-2 text-[11px] font-semibold text-ink-light">{t.name}</div>
                      <div className="font-mono text-[10px] text-ink-dim">{t.hex}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="card-dark flex h-full flex-col justify-between rounded-2xl p-7">
                <div>
                  <h2 className="text-2xl font-bold text-ink-light">What We Design</h2>
                  <ul className="mt-5 space-y-3">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-ink-light">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sky" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-[rgba(148,163,184,0.12)] pt-5">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight">Deliverables</h3>
                    <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                      {service.deliverables.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-7">
                  <ButtonLink href="/contact" variant="primary" className="w-full">
                    Start a UI/UX Engagement
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Want Your Product to Feel Effortless & Trustworthy?"
        description="Let's refine your interface hierarchy, design system, and responsive user journeys."
        buttonLabel="Get a Free Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
