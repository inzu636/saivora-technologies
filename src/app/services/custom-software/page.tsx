import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Code2, Database, GitBranch, Workflow } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { getServiceById } from "@/config/services";

const service = getServiceById("custom-software");

export const metadata: Metadata = {
  title: service.title,
  description: service.shortDescription,
  alternates: { canonical: service.href },
};

const layers = [
  { icon: Code2, title: "Business Logic Layer", desc: "Rules, validations, approvals, and workflow state tailored to how your team operates." },
  { icon: Database, title: "Structured Data Layer", desc: "Clean PostgreSQL or MongoDB schemas keeping operational records organized and searchable." },
  { icon: Workflow, title: "Integration Layer", desc: "REST APIs connecting email, payment gateways, CRMs, and existing business utilities." },
  { icon: GitBranch, title: "Maintainable Codebase", desc: "Version-controlled, modular TypeScript / Python architecture built for long-term evolution." },
];

export default function CustomSoftwarePage() {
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

      {/* System Layers Architecture Grid */}
      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {layers.map(({ icon: LayerIcon, title, desc }, idx) => (
              <Reveal key={title} delay={idx * 0.04}>
                <div className="card-dark h-full rounded-2xl p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/12 text-highlight">
                    <LayerIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold text-ink-light">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Split Scope & Benefits */}
      <section className="bg-bg-secondary border-y border-[rgba(148,163,184,0.12)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl font-bold text-ink-light">What We Engineer</h2>
            <ul className="mt-6 space-y-3.5">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-xl border border-[rgba(148,163,184,0.14)] bg-bg-card p-4 text-sm text-ink-light">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Discuss Custom Software
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-6">
            <div className="gradient-border-panel p-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky">Deliverables</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-light">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-dark rounded-2xl p-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-highlight">Technologies</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span key={tech} className="rounded-lg border border-[rgba(148,163,184,0.18)] bg-bg-primary px-3 py-1.5 text-xs font-medium text-ink-light">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="Outgrown Spreadsheets & Manual Workflows?"
        description="Let's design a practical custom application tailored to your team's real operations."
        buttonLabel="Start Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
