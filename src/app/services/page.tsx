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
    "Explore SAIVORA TECHNOLOGIES services: website development, custom software, web applications, e-commerce, UI/UX design, digital marketing, AI integration, and maintenance.",
  alternates: {
    canonical: "/services",
  },
};

const accentBadge = {
  teal: "bg-teal/12 text-teal-dark border-teal/30",
  blue: "bg-blue/10 text-blue border-blue/25",
  purple: "bg-purple/10 text-purple border-purple/25",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Full-Spectrum Digital & Software Services"
        description="From high-performing business websites to custom software, web applications, and AI integration—every service is crafted for reliability, clarity, and growth."
      />

      {/* Quick Anchor Navigation */}
      <section className="border-b border-border-soft bg-surface py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {servicesData.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-border-soft bg-pearl px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-teal/60 hover:text-teal-dark"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-border-soft">
        {servicesData.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={cn(
                "scroll-mt-24 py-16 sm:py-20",
                isEven ? "bg-surface" : "bg-pearl"
              )}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal>
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Main Overview */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex h-12 w-12 items-center justify-center rounded-xl border",
                            accentBadge[service.accent]
                          )}
                        >
                          <Icon name={service.icon} className="h-6 w-6" />
                        </span>
                        <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-muted">
                          Service 0{index + 1}
                        </span>
                      </div>

                      <h2 className="mt-5 text-2xl font-bold text-ink sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                        {service.fullDescription}
                      </p>

                      {service.technologies.length > 0 ? (
                        <div className="mt-6">
                          <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
                            Relevant Technologies &amp; Focus
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {service.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-border-soft bg-pearl px-2.5 py-1 text-xs font-medium text-ink"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : null}

                      <div className="mt-8">
                        <ButtonLink href="/contact" variant="secondary">
                          Inquire About {service.shortTitle}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </ButtonLink>
                      </div>
                    </div>

                    {/* Features & Benefits */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                      <div className="card-surface rounded-2xl p-6">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                          Key Features
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.features.map((feature) => (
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

                      <div className="card-surface rounded-2xl p-6">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                          Business Benefits
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-muted"
                            >
                              <Sparkles
                                className="mt-0.5 h-4 w-4 shrink-0 text-blue"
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
        buttonLabel="Discuss Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
