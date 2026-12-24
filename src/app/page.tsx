import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Clock,
  Compass,
  Layers,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { TechMarquee } from "@/components/home/TechMarquee";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { ContactForm } from "@/components/contact/ContactForm";
import { servicesData } from "@/config/services";
import { portfolioProjects } from "@/config/portfolio";
import { productStatusLegend, productsData } from "@/config/products";
import { getConfiguredSocials, getWhatsappUrl, siteConfig } from "@/config/site";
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
  const whatsappUrl = getWhatsappUrl();
  const featuredProjects = portfolioProjects.slice(0, 3);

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

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Trust & Technology Strip */}
      <TechMarquee />

      {/* 3. Services Section */}
      <section className="bg-bg-primary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Capabilities Built for Modern Businesses"
              description="From high-performing websites and mobile experiences to custom software and intelligent automation—every engagement is engineered for lasting clarity and scale."
            />
            <ButtonLink href="/services" variant="outline" className="w-fit shrink-0">
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {servicesData.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 0.025, 0.12)}>
                <article className="card-dark card-dark-hover flex h-full flex-col rounded-2xl p-6">
                  <div
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                      service.accent === "sky"
                        ? "border-sky/25 bg-sky/10 text-sky"
                        : "border-accent/30 bg-accent/12 text-accent-hover"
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
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-sky transition-colors hover:text-sky-soft"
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

      {/* 4. Industries We Serve */}
      <section
        id="industries"
        className="bg-section-grid scroll-mt-20 border-y border-[rgba(148,163,184,0.12)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries"
            title="Industries We Serve"
            description="We adapt modern web, software, and automation workflows to match the practical operational needs of diverse business sectors."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.industries.map((industry, index) => (
              <Reveal key={industry.name} delay={Math.min(index * 0.025, 0.12)}>
                <div className="card-dark h-full rounded-2xl p-6 transition-colors hover:border-[rgba(56,189,248,0.35)]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(148,163,184,0.16)] bg-bg-secondary text-sky">
                    <Icon name={industry.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink-light">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            ))}

            {/* Balanced 8th Card */}
            <Reveal delay={0.14}>
              <div className="gradient-border-panel flex h-full flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky/30 bg-sky/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-soft">
                    Custom Fit
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink-light">
                    Have a Unique Sector?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Share your workflow requirements and we will design a practical
                    technology approach around them.
                  </p>
                </div>
                <div className="mt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sky transition-colors hover:text-sky-soft"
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

      {/* 5. Why Choose SAIVORA — Asymmetric Bento Layout */}
      <section className="bg-bg-primary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose SAIVORA"
            title="Engineering Discipline Meets Business Clarity"
            description="We focus on what actually creates durable software—clean architecture, clear communication, and purposeful user experience."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Large Featured Primary Panel */}
            <Reveal className="lg:col-span-7">
              <div className="gradient-border-panel flex h-full flex-col justify-between overflow-hidden p-8 sm:p-10">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-soft">
                    {siteConfig.whyChooseUs[0].tag}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-ink-light sm:text-3xl">
                    {siteConfig.whyChooseUs[0].title}
                  </h3>
                  <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-muted sm:text-base">
                    {siteConfig.whyChooseUs[0].description}
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[rgba(148,163,184,0.14)] pt-6 sm:grid-cols-3">
                  {[
                    { icon: Compass, text: "Clear Scope" },
                    { icon: Layers, text: "Modular Code" },
                    { icon: ShieldCheck, text: "Full Ownership" },
                  ].map(({ icon: FeatureIcon, text }) => (
                    <div
                      key={text}
                      className="flex items-center gap-2 text-sm font-medium text-ink-light"
                    >
                      <FeatureIcon className="h-4 w-4 text-sky" aria-hidden="true" />
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right Stacked Pair */}
            <div className="grid grid-cols-1 gap-5 lg:col-span-5">
              {siteConfig.whyChooseUs.slice(1, 3).map((item, idx) => (
                <Reveal key={item.title} delay={0.05 * (idx + 1)}>
                  <div className="card-dark h-full rounded-2xl p-6 sm:p-7">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-hover">
                      {item.tag}
                    </span>
                    <h3 className="mt-2.5 text-xl font-bold text-ink-light">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Bottom Asymmetric Row (3 balanced columns) */}
            {siteConfig.whyChooseUs.slice(3).map((item, idx) => (
              <Reveal key={item.title} delay={0.05 * (idx + 1)} className="lg:col-span-4">
                <div className="card-dark h-full rounded-2xl p-6">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-soft">
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                    {item.tag}
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-ink-light">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Development Process — Scroll Timeline */}
      <section className="bg-bg-secondary border-y border-[rgba(148,163,184,0.12)] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Development Process"
            title="A Structured Path From Idea to Launch"
            description="Six transparent phases keep scope focused, engineering disciplined, and launches predictable."
            align="center"
          />

          <div className="relative mx-auto mt-14 max-w-4xl">
            {/* Vertical subtle timeline spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-sky/60 via-accent/55 to-sky/20 md:left-1/2 md:-translate-x-px"
            />

            <ol className="space-y-8 md:space-y-10">
              {siteConfig.workingProcess.map((step, index) => {
                const isRight = index % 2 === 1;
                return (
                  <li key={step.number} className="relative">
                    <Reveal delay={Math.min(index * 0.04, 0.16)}>
                      <div
                        className={cn(
                          "grid grid-cols-1 items-center gap-4 md:grid-cols-2 md:gap-10",
                          isRight && "md:text-left"
                        )}
                      >
                        {/* Step Content */}
                        <div
                          className={cn(
                            "pl-14 md:pl-0",
                            isRight
                              ? "md:col-start-2 md:pl-6"
                              : "md:col-start-1 md:pr-6 md:text-right"
                          )}
                        >
                          <div className="card-dark rounded-2xl p-6 transition-colors hover:border-accent/45">
                            <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-sky">
                              Phase {step.number}
                            </span>
                            <h3 className="mt-1.5 text-lg font-bold text-ink-light">
                              {step.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                              {step.description}
                            </p>
                          </div>
                        </div>

                        {/* Timeline Node */}
                        <div
                          aria-hidden="true"
                          className="absolute top-6 left-5 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-sky/45 bg-bg-primary font-heading text-xs font-bold text-ink-light shadow-[0_0_20px_-4px_rgba(56,189,248,0.5)] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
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

      {/* 7. Portfolio / Our Work Preview */}
      <section className="bg-bg-primary py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Work"
              title="Concept & Demonstration Showcase"
              description="Selected internal concept projects demonstrating how we design and architect modern business applications. Clearly labelled as concepts—never fabricated client work."
            />
            <ButtonLink href="/portfolio" variant="outline" className="w-fit shrink-0">
              Explore Full Portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.05}>
                <article className="card-dark card-dark-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative">
                    <ProjectVisual theme={project.visualTheme} />
                    <span className="absolute top-3 left-3 rounded-full border border-[rgba(56,189,248,0.3)] bg-bg-primary/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-sky-soft backdrop-blur-sm">
                      {project.label}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sky">
                      {project.category}
                    </span>
                    <h3 className="mt-1.5 text-xl font-bold text-ink-light">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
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
                    <div className="mt-auto pt-5">
                      <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-sky transition-colors hover:text-sky-soft"
                      >
                        View Project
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

      {/* 8. SAIVORA Products — Visually Distinct Section */}
      <section
        id="products"
        className="bg-section-grid scroll-mt-20 border-y border-[rgba(148,163,184,0.14)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="SAIVORA Products"
              title="Our Own Software Lab & Upcoming SaaS"
              description="Alongside client engineering, we plan focused software products designed to simplify recurring business workflows."
            />
            <div className="flex flex-wrap gap-2">
              {productStatusLegend.map((item) => (
                <span
                  key={item.status}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
                    item.tone === "sky"
                      ? "border-sky/35 bg-sky/10 text-sky-soft"
                      : item.tone === "indigo"
                      ? "border-accent/40 bg-accent/12 text-ink-light"
                      : "border-[rgba(148,163,184,0.2)] bg-bg-card text-ink-muted"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      item.tone === "sky"
                        ? "bg-sky"
                        : item.tone === "indigo"
                        ? "bg-accent"
                        : "bg-slate-400"
                    )}
                    aria-hidden="true"
                  />
                  {item.status}
                </span>
              ))}
            </div>
          </div>

          {productsData.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {productsData.map((product) => (
                <Reveal key={product.id}>
                  <article className="gradient-border-panel flex h-full flex-col p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-dim">
                        {product.category}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                          product.status === "Available"
                            ? "border-sky/35 bg-sky/10 text-sky-soft"
                            : product.status === "In Development"
                            ? "border-accent/40 bg-accent/15 text-ink-light"
                            : "border-[rgba(148,163,184,0.22)] bg-bg-secondary text-ink-muted"
                        )}
                      >
                        {product.status}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold text-ink-light">{product.name}</h3>
                    <p className="mt-1 text-sm font-medium text-sky">{product.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {product.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {product.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-sm text-ink-light"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    {product.ctaHref ? (
                      <div className="mt-auto pt-6">
                        <ButtonLink href={product.ctaHref} variant="primary" size="sm">
                          Explore Product
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </ButtonLink>
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="gradient-border-panel mt-12 grid grid-cols-1 gap-8 p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-light">
                    <Boxes className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                    Product Releases Coming Soon
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-ink-light sm:text-3xl">
                    Honest Roadmap — No Placeholder Product Claims
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted">
                    Our dedicated SaaS products will be published here with real demos and
                    transparent release stages (<strong className="text-ink-light">Available</strong>,{" "}
                    <strong className="text-ink-light">In Development</strong>, and{" "}
                    <strong className="text-ink-light">Coming Soon</strong>) as soon as they
                    are ready for public announcement.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3.5">
                    <ButtonLink href="/contact" variant="primary">
                      Request Product Updates
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink href="/solutions" variant="outline">
                      Explore Custom Solutions
                    </ButtonLink>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 lg:col-span-5">
                  {productStatusLegend.map((item) => (
                    <div
                      key={item.status}
                      className="rounded-xl border border-[rgba(148,163,184,0.15)] bg-bg-secondary/90 p-4"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-ink-light">
                        <Sparkles
                          className={cn(
                            "h-4 w-4",
                            item.tone === "sky"
                              ? "text-sky"
                              : item.tone === "indigo"
                              ? "text-accent-hover"
                              : "text-ink-dim"
                          )}
                          aria-hidden="true"
                        />
                        {item.status}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 9. Testimonials (ONLY rendered if genuine testimonials exist) */}
      {siteConfig.testimonials.length > 0 ? (
        <section className="bg-bg-primary py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Testimonials"
              title="What Our Clients Say"
              align="center"
            />
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {siteConfig.testimonials.map((item) => (
                <article key={item.id} className="card-dark rounded-2xl p-6">
                  <Quote className="h-6 w-6 text-sky/70" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-ink-light">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-5 border-t border-[rgba(148,163,184,0.12)] pt-4">
                    <div className="text-sm font-semibold text-ink-light">{item.author}</div>
                    <div className="text-xs text-ink-muted">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 10. Contact Section */}
      <section className="bg-bg-primary py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeading
                eyebrow="Get In Touch"
                title="Let's Build Something Great Together."
                description="Tell us about your website, software system, mobile product, or automation goals. Our team will review your requirements and respond clearly."
              />

              <div className="mt-8 space-y-4">
                <div className="card-dark rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-sky-soft">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Simple Next Steps
                  </div>
                  <ol className="mt-3.5 space-y-2.5 text-sm text-ink-muted">
                    <li>
                      <strong className="text-ink-light">1.</strong> Share your project
                      idea and priorities using the form.
                    </li>
                    <li>
                      <strong className="text-ink-light">2.</strong> We align on scope,
                      features, and technical approach.
                    </li>
                    <li>
                      <strong className="text-ink-light">3.</strong> Receive a clear
                      roadmap and honest implementation estimate.
                    </li>
                  </ol>
                </div>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[rgba(56,189,248,0.3)] bg-sky/[0.08] px-5 py-3 text-sm font-semibold text-sky-soft transition-colors hover:bg-sky/[0.15]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp
                  </a>
                ) : null}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2.5 text-xs text-ink-dim">
              <ShieldCheck className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
              <span>Your inquiry is validated securely and used only to respond to you.</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
