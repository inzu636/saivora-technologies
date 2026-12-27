import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Learn how SAIVORA TECHNOLOGIES delivers software projects through Discovery, Planning, UI/UX Design, Development, QA Testing, and Deployment & Support.",
  alternates: {
    canonical: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Process"
        title="How We Take Ideas From Concept to Launch"
        description="A structured six-stage delivery lifecycle designed to reduce guesswork, keep communication transparent, and ship maintainable software."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Process" }]}
      />

      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-5 w-px bg-gradient-to-b from-sky/70 via-accent/60 to-sky/20 md:left-1/2 md:-translate-x-px"
            />

            <ol className="space-y-8 md:space-y-12">
              {siteConfig.workingProcess.map((step, index) => {
                const isRight = index % 2 === 1;
                return (
                  <li key={step.number} className="relative">
                    <Reveal delay={Math.min(index * 0.04, 0.16)}>
                      <div className="grid grid-cols-1 items-center md:grid-cols-2 md:gap-12">
                        <div
                          className={cn(
                            "pl-14 md:pl-0",
                            isRight ? "md:col-start-2 md:pl-4" : "md:col-start-1 md:pr-4"
                          )}
                        >
                          <div className="card-dark rounded-2xl p-6 sm:p-7">
                            <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-sky">
                              Stage {step.number}
                            </span>
                            <h2 className="mt-2 text-xl font-bold text-ink-light sm:text-2xl">
                              {step.title}
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                              {step.description}
                            </p>
                            <div className="mt-5 border-t border-[rgba(148,163,184,0.12)] pt-4">
                              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-highlight">
                                Key Deliverables
                              </div>
                              <ul className="mt-2.5 space-y-2">
                                {step.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-center gap-2 text-sm text-ink-light"
                                  >
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div
                          aria-hidden="true"
                          className="absolute top-6 left-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-sky/45 bg-bg-primary font-heading text-xs font-bold text-ink-light shadow-[0_0_22px_-4px_rgba(56,189,248,0.5)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                        >
                          {step.number}
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Ready to Begin?"
        heading="Start With Stage 01 — Discovery & Discussion"
        description="Tell us about your project idea and we'll walk through scope, timelines, and practical technical options together."
        buttonLabel="Get a Free Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
