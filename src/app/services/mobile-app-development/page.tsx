import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Smartphone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { getServiceById } from "@/config/services";

const service = getServiceById("mobile-app-development");

export const metadata: Metadata = {
  title: service.title,
  description: service.shortDescription,
  alternates: { canonical: service.href },
};

export default function MobileAppDevelopmentPage() {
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

      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Twin Mobile Device Mockup */}
          <Reveal className="flex justify-center gap-5 lg:col-span-6" >
            <div aria-hidden="true" className="w-[180px] rounded-[2rem] border border-[rgba(148,163,184,0.25)] bg-bg-secondary p-2.5 shadow-2xl sm:w-[210px]">
              <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-slate-700" />
              <div className="space-y-2.5 rounded-[1.4rem] bg-bg-primary p-3.5">
                <div className="h-2 w-12 rounded bg-sky/75" />
                <div className="h-3.5 w-full rounded bg-white/80" />
                <div className="h-20 rounded-xl bg-gradient-to-br from-accent/35 to-sky/25" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-10 rounded-lg bg-bg-card" />
                  <div className="h-10 rounded-lg bg-bg-card" />
                </div>
                <div className="h-7 rounded-lg bg-accent" />
              </div>
            </div>
            <div aria-hidden="true" className="mt-8 w-[180px] rounded-[2rem] border border-[rgba(148,163,184,0.2)] bg-bg-secondary p-2.5 shadow-2xl sm:w-[210px]">
              <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-slate-700" />
              <div className="space-y-2.5 rounded-[1.4rem] bg-bg-primary p-3.5">
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-14 rounded bg-white/75" />
                  <Smartphone className="h-3.5 w-3.5 text-sky" />
                </div>
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg bg-bg-card p-2">
                    <div className="h-6 w-6 rounded-md bg-sky/20" />
                    <div className="flex-1 space-y-1">
                      <div className="h-2 w-4/5 rounded bg-white/65" />
                      <div className="h-1.5 w-1/2 rounded bg-slate-500/60" />
                    </div>
                  </div>
                ))}
                <div className="h-6 rounded-lg border border-sky/35 bg-sky/10" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <h2 className="text-3xl font-bold text-ink-light">
              Connected Mobile Experiences on Android &amp; iOS
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              We focus on clean mobile usability, fast loading, and shared backend APIs so
              your mobile app and web platform stay synchronized without duplicate logic.
            </p>
            <ul className="mt-6 space-y-3">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-ink-light">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span key={tech} className="rounded-lg border border-[rgba(148,163,184,0.18)] bg-bg-secondary px-3 py-1.5 text-xs font-medium text-ink-light">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Discuss Your Mobile App
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        heading="Bringing Your Service to Mobile Users?"
        description="Share your mobile product vision and we'll help choose the right cross-platform or PWA approach."
        buttonLabel="Start Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
