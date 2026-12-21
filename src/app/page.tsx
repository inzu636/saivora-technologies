import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Layers, Target } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { CtaBand } from "@/components/home/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { servicesData } from "@/config/services";
import { getConfiguredSocials, getEnabledExpertise, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

const accentIconStyles = {
  teal: "bg-teal/12 text-teal-dark border-teal/25",
  blue: "bg-blue/10 text-blue border-blue/20",
  purple: "bg-purple/10 text-purple border-purple/20",
};

export default function HomePage() {
  const expertise = getEnabledExpertise();
  const socials = getConfiguredSocials();

  // Only include accurate, verified fields in structured data (no invented address/foundingDate/ratings).
  const organizationJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    ...(siteConfig.isProductionUrlConfigured ? { url: siteConfig.websiteUrl } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(socials.length > 0 ? { sameAs: socials.map((s) => s.href) } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: Services Overview */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="What We Do"
              title="Technology Services Built for Growth"
              description="End-to-end digital services engineered to strengthen your online presence, streamline operations, and solve real business challenges."
            />
            <ButtonLink href="/services" variant="outline-light" className="w-fit shrink-0">
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicesData.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 0.025, 0.12)}>
                <article className="card-surface card-surface-hover flex h-full flex-col rounded-2xl p-6">
                  <div
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                      accentIconStyles[service.accent]
                    )}
                  >
                    <Icon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {service.shortDescription}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-teal-dark"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: About Company Preview */}
      <section className="bg-pearl py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Who We Are"
              title="Building Digital Experiences That Matter"
              description="SAIVORA TECHNOLOGIES is an emerging technology company focused on helping businesses turn practical ideas into modern, dependable digital solutions."
            />
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              Whether you need a credible corporate website, a custom software workflow, an
              interactive web application, or targeted AI integration, we prioritize clean
              architecture, transparent communication, and technology that serves a clear
              business purpose.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <ButtonLink href="/about" variant="secondary">
                More About SAIVORA
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/solutions" variant="outline-light">
                Explore Solutions
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-soft bg-surface p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal/15 text-teal-dark">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">Our Mission</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  To help businesses solve problems and grow through accessible, reliable,
                  and innovative technology solutions.
                </p>
              </div>

              <div className="rounded-2xl border border-border-soft bg-surface p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-purple/15 text-purple">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">Our Vision</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  To become a trusted technology partner delivering meaningful digital
                  experiences and scalable solutions.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-navy p-6 text-pearl sm:col-span-2">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                      Guiding Principle
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-pearl">
                      {siteConfig.tagline}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-slate-300">
                      Every feature, interface, and line of code is guided by practical
                      business utility—never unnecessary complexity.
                    </p>
                  </div>
                  <Layers className="hidden h-9 w-9 shrink-0 text-teal/80 sm:block" aria-hidden="true" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Why Choose Us */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A Practical, Transparent Engineering Approach"
            description="We focus on fundamentals that create lasting value—clear requirements, reliable execution, honest communication, and long-term maintainability."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.whyChooseUs.map((item, index) => (
              <Reveal key={item.title} delay={Math.min(index * 0.025, 0.1)}>
                <div className="card-surface h-full rounded-2xl p-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-ink">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Our Expertise */}
      <section className="bg-navy-grid border-y border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Expertise"
            title="Modern Technologies We Work With"
            description="We select proven, maintainable tools matched to your project's actual goals, timeline, and scalability requirements."
            align="center"
            theme="dark"
          />

          <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {expertise.map((tech, index) => (
              <Reveal key={tech.name} delay={Math.min(index * 0.02, 0.1)}>
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] px-4 py-5 text-center backdrop-blur-sm transition-colors duration-200 hover:border-teal/50 hover:bg-white/[0.09]">
                  <span className="text-sm font-semibold text-pearl">{tech.name}</span>
                  <span className="mt-1 text-[11px] font-medium text-slate-400">
                    {tech.category}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Working Process */}
      <section className="bg-pearl py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Working Process"
            title="How We Turn Ideas Into Working Products"
            description="A clear, structured six-step process keeps scope focused, communication transparent, and quality consistent from discovery through ongoing support."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.workingProcess.map((step, index) => (
              <Reveal key={step.number} delay={Math.min(index * 0.05, 0.25)}>
                <div className="relative h-full rounded-2xl border border-border-soft bg-surface p-6 transition-colors duration-200 hover:border-teal/45">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-heading text-sm font-bold text-[#75E8DF]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Industries We Serve */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Digital Solutions Across Diverse Sectors"
            description="We adapt our web, software, and automation capabilities to match the real workflows of each industry we support."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.industries.map((industry, index) => (
              <Reveal key={industry.name} delay={Math.min(index * 0.025, 0.12)}>
                <div className="card-surface h-full rounded-2xl p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-soft bg-surface text-blue">
                    <Icon name={industry.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{industry.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            ))}

            {/* Balanced 8th CTA Card so 4x2 desktop grid has no orphan slot */}
            <Reveal delay={0.14}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-navy p-6 text-pearl shadow-[0_14px_34px_-18px_rgba(20,36,58,0.5)]">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/35 bg-teal/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#75E8DF]">
                    Custom Fit
                  </span>
                  <h3 className="mt-4 text-base font-bold text-pearl">
                    Have a Different Domain?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Tell us about your industry workflow and we&apos;ll tailor a practical digital approach around it.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-[#75E8DF]"
                  >
                    Discuss Your Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 8: CTA Band */}
      <CtaBand
        eyebrow="Let's Work Together"
        heading="Have a Project in Mind?"
        description="Let's discuss your idea and turn it into a powerful digital solution."
        buttonLabel="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
