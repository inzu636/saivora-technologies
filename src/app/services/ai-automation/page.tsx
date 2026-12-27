import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { getServiceById } from "@/config/services";

const service = getServiceById("ai-automation");

export const metadata: Metadata = {
  title: service.title,
  description: service.shortDescription,
  alternates: { canonical: service.href },
};

const pipeline = [
  { icon: Workflow, step: "01", title: "Trigger Event", desc: "Form submission, user message, or scheduled operational input." },
  { icon: ShieldCheck, step: "02", title: "Validation & Guardrails", desc: "Strict Zod schema validation, rate limiting, and sanitization." },
  { icon: Sparkles, step: "03", title: "Secure AI / API Call", desc: "Server-side execution with encrypted secrets—never exposed to browser." },
  { icon: Lock, step: "04", title: "Verified Output", desc: "Structured response, routing, email delivery, or safe fallback." },
];

export default function AiAutomationPage() {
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

      {/* Pipeline Diagram */}
      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map(({ icon: StepIcon, step, title, desc }, idx) => (
              <Reveal key={title} delay={idx * 0.04}>
                <div className="gradient-border-panel h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky/25 bg-sky/10 text-sky">
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-xs font-bold text-highlight">{step}</span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-ink-light">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="card-dark rounded-2xl p-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky">Capabilities</h3>
              <ul className="mt-4 space-y-3 text-sm text-ink-light">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sky" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-dark rounded-2xl p-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-highlight">Stack &amp; Safety</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Every AI integration uses protected server-side API keys, strict request
                validation, and clear fallbacks so automation remains safe and dependable.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span key={tech} className="rounded-lg border border-[rgba(148,163,184,0.18)] bg-bg-secondary px-3 py-1.5 text-xs font-medium text-ink-light">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-7">
                <ButtonLink href="/contact" variant="primary">
                  Explore AI Automation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to Automate Repetitive Workflows Safely?"
        description="Tell us which manual tasks slow your team down and we'll propose practical AI & API integrations."
        buttonLabel="Let's Discuss Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
