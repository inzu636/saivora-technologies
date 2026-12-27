import type { Metadata } from "next";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/home/CtaBand";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Explore how SAIVORA TECHNOLOGIES supports Healthcare, Education, Retail & E-commerce, Real Estate, Hospitality, Manufacturing, Startups, and Professional Services.",
  alternates: {
    canonical: "/industries",
  },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Digital Solutions Adapted to Your Sector"
        description="We combine modern web, software, mobile, and automation capabilities with a clear understanding of how different industries operate and serve customers."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />

      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {siteConfig.industries.map((industry, index) => (
              <Reveal key={industry.name} delay={Math.min(index * 0.03, 0.14)}>
                <article className="card-dark flex h-full flex-col rounded-2xl p-7 transition-colors hover:border-accent/45 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky/25 bg-sky/10 text-sky">
                      <Icon name={industry.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-ink-dim">
                        Sector 0{index + 1}
                      </span>
                      <h2 className="text-xl font-bold text-ink-light sm:text-2xl">
                        {industry.name}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {industry.description}
                  </p>

                  <div className="mt-6 border-t border-[rgba(148,163,184,0.12)] pt-5">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight">
                      Typical Solutions
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {industry.solutions.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-ink-light"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6">
                    <ButtonLink href="/contact" variant="outline" size="sm">
                      Discuss a {industry.name} Project
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Custom Fit"
        heading="Operating in a Different Sector?"
        description="Every business workflow is unique. Tell us about yours and we will outline a tailored digital approach."
        buttonLabel="Let's Discuss Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
