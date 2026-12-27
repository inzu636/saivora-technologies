import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { servicesData } from "@/config/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SAIVORA TECHNOLOGIES services: Website Development, Custom Software, Web Applications, E-commerce, Mobile Apps, UI/UX Design, and AI & Automation.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Specialized Digital & Software Engineering Services"
        description="Select any service below to explore its dedicated page—complete with features, business benefits, deliverables, technologies, and tailored architecture."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 0.035, 0.16)}>
                <article
                  className={cn(
                    "card-dark card-dark-hover flex h-full flex-col rounded-2xl p-7",
                    index === 0 && "lg:col-span-2"
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-xl border",
                        service.accent === "sky"
                          ? "border-sky/25 bg-sky/10 text-sky"
                          : "border-accent/35 bg-accent/15 text-highlight"
                      )}
                    >
                      <Icon name={service.icon} className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-[rgba(148,163,184,0.18)] bg-bg-secondary px-3 py-1 text-[11px] font-medium text-ink-muted">
                      {service.eyebrow}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold text-ink-light">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {service.fullDescription}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {service.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-ink-light">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[rgba(148,163,184,0.16)] bg-bg-secondary px-2.5 py-1 text-[11px] font-medium text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-[rgba(148,163,184,0.12)] pt-5">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky transition-colors hover:text-sky-soft"
                      >
                        Explore {service.shortTitle}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Not Sure Where to Start?"
        heading="Tell Us Your Goals — We'll Recommend the Right Scope"
        description="Whether you need a fresh corporate website or a custom full-stack platform, we'll outline a clear, honest plan."
        buttonLabel="Get a Free Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
