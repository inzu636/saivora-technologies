import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { CtaBand } from "@/components/home/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { servicesData } from "@/config/services";
import { portfolioProjects } from "@/config/portfolio";
import { getConfiguredSocials, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${siteConfig.companyName} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const socials = getConfiguredSocials();
  const featuredProjects = portfolioProjects.slice(0, 3);

  const normalizedPhone = siteConfig.contact.phone
    ? siteConfig.contact.phone.replace(/[^\d+]/g, "")
    : "";

  const organizationJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    areaServed: "IN",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Malika Sanjay Nagar, Malad East",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    ...(siteConfig.isProductionUrlConfigured ? { url: siteConfig.websiteUrl } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    ...(normalizedPhone ? { telephone: normalizedPhone } : {}),
    ...(normalizedPhone || siteConfig.contact.email
      ? {
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer service",
              areaServed: "IN",
              ...(normalizedPhone ? { telephone: normalizedPhone } : {}),
              ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
            },
          ],
        }
      : {}),
    ...(socials.length > 0 ? { sameAs: socials.map((s) => s.href) } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Services Overview — Each Card Links to Dedicated Service Page */}
      <section className="bg-bg-primary py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="End-to-End Digital Capabilities"
              description="Explore dedicated service pages built around specific business outcomes—from responsive websites and e-commerce to custom software, mobile apps, and AI automation."
            />
            <ButtonLink href="/services" variant="outline" className="w-fit shrink-0">
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {servicesData.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 0.03, 0.14)}>
                <article className="card-dark card-dark-hover flex h-full flex-col rounded-xl p-6">
                  <div
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-lg border",
                      service.accent === "sky"
                        ? "border-sky/25 bg-sky/10 text-sky"
                        : "border-accent/30 bg-accent/12 text-highlight"
                    )}
                  >
                    <Icon name={service.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-[17px] font-bold leading-snug text-ink-light">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {service.shortDescription}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky transition-colors hover:text-sky-soft"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Balanced 8th Card pointing to /process */}
            <Reveal delay={0.16}>
              <div className="gradient-border-panel flex h-full flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/30 bg-accent/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-highlight">
                    How We Deliver
                  </span>
                  <h3 className="mt-4 text-[17px] font-bold text-ink-light">
                    Structured 6-Step Process
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    See how we take projects cleanly from initial discovery and UI/UX design
                    to testing, launch, and ongoing support.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/process"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sky transition-colors hover:text-sky-soft"
                  >
                    Explore Our Process
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us — Asymmetric Bento Layout */}
      <section className="bg-section-grid border-y border-[rgba(148,163,184,0.12)] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Built for Reliability, Clarity & Growth"
              description="Practical engineering standards and honest collaboration—focused on solving business problems rather than chasing hype."
            />
            <ButtonLink href="/about" variant="outline" className="w-fit shrink-0">
              About SAIVORA
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-11 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="gradient-border-panel flex h-full flex-col justify-between p-8">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight">
                    {siteConfig.whyChooseUs[0].tag}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-ink-light sm:text-3xl">
                    {siteConfig.whyChooseUs[0].title}
                  </h3>
                  <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
                    {siteConfig.whyChooseUs[0].description}
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[rgba(148,163,184,0.14)] pt-6 sm:grid-cols-3">
                  {[
                    { icon: Compass, text: "Clear Scope" },
                    { icon: Layers, text: "Modular Builds" },
                    { icon: ShieldCheck, text: "Full Ownership" },
                  ].map(({ icon: FeatureIcon, text }) => (
                    <div key={text} className="flex items-center gap-2 text-sm font-medium text-ink-light">
                      <FeatureIcon className="h-4 w-4 text-sky" aria-hidden="true" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 lg:col-span-5">
              {siteConfig.whyChooseUs.slice(1, 3).map((item, idx) => (
                <Reveal key={item.title} delay={0.05 * (idx + 1)}>
                  <div className="card-dark h-full rounded-xl p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky">
                      {item.tag}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-ink-light">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {siteConfig.whyChooseUs.slice(3).map((item, idx) => (
              <Reveal key={item.title} delay={0.04 * (idx + 1)} className="lg:col-span-4">
                <div className="card-dark h-full rounded-xl p-6">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                    {item.tag}
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-ink-light">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries We Serve (8 Balanced Cards) */}
      <section className="bg-bg-primary py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries"
              title="Industries We Serve"
              description="Practical digital solutions adapted to the real operational needs of modern sectors."
            />
            <ButtonLink href="/industries" variant="outline" className="w-fit shrink-0">
              Explore Industries
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.industries.map((industry, index) => (
              <Reveal key={industry.name} delay={Math.min(index * 0.025, 0.14)}>
                <Link
                  href="/industries"
                  className="card-dark card-dark-hover block h-full rounded-xl p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.16)] bg-bg-secondary text-sky">
                    <Icon name={industry.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink-light">{industry.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {industry.description}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Working Process — Visual Timeline Preview */}
      <section className="bg-bg-secondary border-y border-[rgba(148,163,184,0.12)] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Process"
              title="From First Conversation to Production Launch"
              description="Six structured steps ensure quality, transparency, and predictable delivery."
            />
            <ButtonLink href="/process" variant="outline" className="w-fit shrink-0">
              Full Process Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-11 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.workingProcess.map((step, index) => (
              <Reveal key={step.number} delay={Math.min(index * 0.03, 0.14)}>
                <div className="card-dark h-full rounded-xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky/35 bg-sky/10 font-heading text-xs font-bold text-sky-soft">
                      {step.number}
                    </span>
                    <span className="h-px flex-1 ml-4 bg-gradient-to-r from-accent/50 to-transparent" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink-light">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Projects Preview */}
      <section className="bg-bg-primary py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Featured Work"
              title="Concept & Demonstration Projects"
              description="Selected sample concepts illustrating our engineering and UI craft. Clearly labelled as concepts—no fake clients or fabricated results."
            />
            <ButtonLink href="/portfolio" variant="outline" className="w-fit shrink-0">
              View Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-11 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.04}>
                <article className="card-dark card-dark-hover group flex h-full flex-col overflow-hidden rounded-xl">
                  <div className="relative overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProjectVisual theme={project.visualTheme} />
                    </div>
                    <span className="absolute top-3 left-3 rounded-full border border-sky/30 bg-bg-primary/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-sky-soft backdrop-blur-sm">
                      {project.label}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-highlight">
                      {project.category}
                    </span>
                    <h3 className="mt-1.5 text-xl font-bold text-ink-light">{project.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[rgba(148,163,184,0.16)] bg-bg-secondary px-2.5 py-1 text-[11px] font-medium text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA Section */}
      <CtaBand
        eyebrow="Get Started"
        heading="Have an Idea? Let's Build Something Great Together."
        description="Tell us about your goals, timeline, or operational challenge—and let's map out a practical digital solution."
        buttonLabel="Start Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
