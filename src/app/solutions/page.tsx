import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/home/CtaBand";
import { solutionsData } from "@/config/solutions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Discover how SAIVORA TECHNOLOGIES solves practical business problems through websites, automation, management systems, e-commerce, web apps, AI, and digital growth solutions.",
  alternates: {
    canonical: "/solutions",
  },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Solutions"
        title="Solving Real Business Challenges With Technology"
        description="Every solution is mapped from a clear operational problem to a practical digital system—built to improve clarity, efficiency, and long-term capability."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
      />

      <section className="bg-bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
          {solutionsData.map((item, index) => (
            <Reveal key={item.id} delay={Math.min(index * 0.03, 0.14)}>
              <article
                id={item.id}
                className="card-dark scroll-mt-24 overflow-hidden rounded-3xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Header Panel */}
                  <div className="border-b border-[rgba(148,163,184,0.14)] bg-bg-secondary p-7 sm:p-9 lg:col-span-5 lg:border-r lg:border-b-0">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                          item.accent === "sky"
                            ? "border-sky/30 bg-sky/10 text-sky"
                            : "border-accent/35 bg-accent/15 text-accent-hover"
                        )}
                      >
                        <Icon name={item.icon} className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-dim">
                        Solution 0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-bold text-ink-light">{item.title}</h2>
                    <p className="mt-1.5 text-sm font-medium text-sky">{item.subtitle}</p>

                    <div className="mt-6 rounded-xl border border-amber-400/25 bg-amber-500/[0.08] p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        The Business Problem
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-amber-100/90">
                        {item.problem}
                      </p>
                    </div>

                    <div className="mt-4 rounded-xl border border-sky/25 bg-sky/[0.08] p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-soft">
                        <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Our Proposed Solution
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-light/95">
                        {item.solution}
                      </p>
                    </div>
                  </div>

                  {/* Right Details Panel */}
                  <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky-soft">
                          Key Features
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {item.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm text-ink-light"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-accent-hover">
                          Expected Benefits
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {item.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-ink-muted"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-hover"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 border-t border-[rgba(148,163,184,0.14)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs font-medium text-ink-muted">
                        Aligned Service:{" "}
                        <strong className="font-semibold text-ink-light">
                          {item.relatedService}
                        </strong>
                      </span>
                      <ButtonLink href="/contact" variant="primary" size="sm">
                        Request This Solution
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Let's Talk"
        heading="Not Sure Which Solution Fits Best?"
        description="Tell us about the challenge you want to solve and we will help you evaluate practical options."
        buttonLabel="Get a Free Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
