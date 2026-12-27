import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Globe, Monitor, Smartphone, Zap } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { getServiceById } from "@/config/services";

const service = getServiceById("website-development");

export const metadata: Metadata = {
  title: service.title,
  description: service.shortDescription,
  alternates: { canonical: service.href },
};

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.fullDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Responsive Blueprint Preview */}
      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="gradient-border-panel p-5">
              <div className="flex items-center justify-between border-b border-[rgba(148,163,184,0.14)] pb-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                </div>
                <span className="text-[11px] font-medium text-ink-muted">responsive-layout.tsx</span>
                <Globe className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
              </div>
              <div className="mt-4 grid grid-cols-12 gap-3" aria-hidden="true">
                <div className="col-span-8 space-y-2.5 rounded-xl border border-[rgba(148,163,184,0.12)] bg-bg-secondary p-4">
                  <div className="h-2 w-20 rounded bg-sky/75" />
                  <div className="h-4 w-full rounded bg-white/80" />
                  <div className="h-4 w-4/5 rounded bg-white/65" />
                  <div className="h-2.5 w-2/3 rounded bg-slate-400/35" />
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 w-20 rounded bg-accent" />
                    <div className="h-6 w-16 rounded border border-white/20" />
                  </div>
                </div>
                <div className="col-span-4 flex flex-col items-center justify-between rounded-xl border border-[rgba(148,163,184,0.14)] bg-bg-primary p-3">
                  <div className="h-1.5 w-8 rounded-full bg-slate-600" />
                  <div className="my-2 w-full space-y-1.5">
                    <div className="h-2 w-4/5 rounded bg-sky/60" />
                    <div className="h-2.5 w-full rounded bg-white/75" />
                    <div className="h-8 w-full rounded bg-accent/25" />
                  </div>
                  <div className="h-1 w-10 rounded-full bg-slate-700" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2.5 text-[11px] text-ink-muted">
                <div className="flex items-center gap-1.5 rounded-lg bg-bg-secondary px-3 py-2">
                  <Monitor className="h-3.5 w-3.5 text-sky" /> Desktop
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-bg-secondary px-3 py-2">
                  <Smartphone className="h-3.5 w-3.5 text-highlight" /> Mobile-first
                </div>
                <div className="flex items-center gap-1.5 rounded-lg bg-bg-secondary px-3 py-2">
                  <Zap className="h-3.5 w-3.5 text-sky" /> Fast SSR/CDN
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <h2 className="text-3xl font-bold text-ink-light">
              Websites Designed for Credibility &amp; Lead Generation
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Your website is often the first impression a potential client has of your
              company. We build structured, accessible, SEO-ready websites that explain your
              value clearly and make getting in touch effortless.
            </p>
            <ul className="mt-6 space-y-3">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-light">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Start a Website Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deliverables & Benefits */}
      <section className="bg-bg-secondary border-y border-[rgba(148,163,184,0.12)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="card-dark rounded-2xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky">Key Deliverables</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-light">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-dark rounded-2xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-highlight">Business Benefits</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-dark rounded-2xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky">Core Stack</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span key={tech} className="rounded-lg border border-[rgba(148,163,184,0.18)] bg-bg-primary px-3 py-1.5 text-xs font-medium text-ink-light">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to Upgrade Your Online Presence?"
        description="Tell us about your business goals and we'll propose a clean multi-page website plan."
        buttonLabel="Get a Free Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
