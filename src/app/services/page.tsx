import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/home/CtaBand";
import { servicesData } from "@/config/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SAIVORA TECHNOLOGIES services: website development, custom software, web applications, e-commerce, mobile apps, UI/UX design, AI integration & automation, and maintenance.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Full-Spectrum Digital & Software Services"
        description="From high-performing business websites and mobile experiences to custom software, web applications, and AI automation—every service is engineered for reliability and growth."
      />

      {/* Quick Anchor Navigation */}
      <section className="border-b border-[rgba(148,163,184,0.14)] bg-bg-secondary py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {servicesData.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-[rgba(148,163,184,0.18)] bg-bg-card px-3.5 py-1.5 text-xs font-medium text-ink-light transition-colors hover:border-sky/50 hover:text-sky-soft"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-[rgba(148,163,184,0.12)]">
        {servicesData.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={cn(
                "scroll-mt-24 py-16 sm:py-20",
                isEven ? "bg-bg-secondary" : "bg-bg-primary"
              )}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex h-12 w-12 items-center justify-center rounded-xl border",
                            service.accent === "sky"
                              ? "border-sky/30 bg-sky/10 text-sky"
                              : "border-accent/35 bg-accent/15 text-accent-hover"
                          )}
                        >
                          <Icon name={service.icon} className="h-6 w-6" />
                        </span>
                        <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-ink-dim">
                          Service 0{index + 1}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl font-bold text-ink-light sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-[15px] leading-relaxed text-ink-muted sm:text-base">
                        {service.fullDescription}
                      </p>

                      {service.technologies.length > 0 ? (
                        <div className="mt-6">
                          <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sky-soft">
                            Relevant Technologies
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {service.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[rgba(148,163,184,0.18)] bg-bg-card px-2.5 py-1 text-xs font-medium text-ink-light"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      <div className="mt-8">
                        <ButtonLink href="/contact" variant="primary">
                          Inquire About {service.shortTitle}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </ButtonLink>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                      <div className="card-dark rounded-2xl p-6">
                        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky-soft">
                          Key Features
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.features.map((feature) => (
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

                      <div className="card-dark rounded-2xl p-6">
                        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-accent-hover">
                          Business Benefits
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-ink-muted"
                            >
                              <Sparkles
                                className="mt-0.5 h-4 w-4 shrink-0 text-accent-hover"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand
        eyebrow="Custom Scope"
        heading="Need a Tailored Combination of Services?"
        description="Share your requirements and our team will suggest a clear, practical roadmap matched to your business goals."
        buttonLabel="Let's Discuss Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
