import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Lightbulb, AlertTriangle } from "lucide-react";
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

const accentStyles = {
  teal: "bg-teal/12 text-teal-dark border-teal/30",
  blue: "bg-blue/10 text-blue border-blue/25",
  purple: "bg-purple/10 text-purple border-purple/25",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business Solutions"
        title="Solving Real Business Challenges With Technology"
        description="Every solution is mapped from a clear operational problem to a practical digital system—built to improve clarity, efficiency, and long-term capability."
      />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {solutionsData.map((item, index) => (
            <Reveal key={item.id} delay={Math.min(index * 0.04, 0.2)}>
              <article
                id={item.id}
                className="card-surface scroll-mt-24 overflow-hidden rounded-3xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left Header Panel */}
                  <div className="border-b border-border-soft bg-pearl p-7 sm:p-9 lg:col-span-5 lg:border-r lg:border-b-0">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                          accentStyles[item.accent]
                        )}
                      >
                        <Icon name={item.icon} className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                        Solution 0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-bold text-ink">{item.title}</h2>
                    <p className="mt-1.5 text-sm font-medium text-blue">
                      {item.subtitle}
                    </p>

                    <div className="mt-6 rounded-xl border border-amber-200/70 bg-amber-50/70 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        The Business Problem
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-amber-950/90">
                        {item.problem}
                      </p>
                    </div>

                    <div className="mt-4 rounded-xl border border-teal/30 bg-teal/8 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-dark">
                        <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Our Proposed Solution
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink">
                        {item.solution}
                      </p>
                    </div>
                  </div>

                  {/* Right Details Panel */}
                  <div className="flex flex-col justify-between bg-surface/60 p-7 sm:p-9 lg:col-span-7">
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                          Key Features
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {item.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm text-ink"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                          Expected Benefits
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {item.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-muted"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 border-t border-border-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-xs font-medium text-muted">
                        Aligned Service:{" "}
                        <strong className="font-semibold text-ink">
                          {item.relatedService}
                        </strong>
                      </span>
                      <ButtonLink href="/contact" variant="secondary" size="sm">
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
        buttonLabel="Talk to Our Team"
        buttonHref="/contact"
      />
    </>
  );
}
