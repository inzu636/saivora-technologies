import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, KeyRound, LayoutDashboard, Server } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { CtaBand } from "@/components/home/CtaBand";
import { getServiceById } from "@/config/services";

const service = getServiceById("web-app-development");

export const metadata: Metadata = {
  title: service.title,
  description: service.shortDescription,
  alternates: { canonical: service.href },
};

export default function WebAppDevelopmentPage() {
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
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl font-bold text-ink-light">
              Dashboards, Portals &amp; Role-Based Web Platforms
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              From client-facing portals to internal operational workspaces, we build web
              applications focused on snappy interactivity, predictable API contracts, and
              clean security practices.
            </p>
            <div className="mt-7 space-y-3">
              {[
                { icon: LayoutDashboard, title: "Interactive Dashboards", text: "Clear tables, filtering, charts, and responsive management views." },
                { icon: KeyRound, title: "Authentication & Roles", text: "Protected sessions, permissions, and account-safe API boundaries." },
                { icon: Server, title: "Clean API Architecture", text: "Structured endpoints validated strictly on the server side." },
              ].map(({ icon: PillarIcon, title, text }) => (
                <div key={title} className="card-dark flex items-start gap-3.5 rounded-xl p-4">
                  <PillarIcon className="mt-0.5 h-5 w-5 shrink-0 text-sky" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-ink-light">{title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Plan Your Web App
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="gradient-border-panel overflow-hidden p-2">
              <div className="overflow-hidden rounded-xl">
                <ProjectVisual theme="education" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 px-2 pb-2">
                {service.technologies.slice(0, 4).map((tech) => (
                  <div key={tech} className="rounded-lg bg-bg-secondary px-3 py-2 text-center text-xs font-medium text-ink-light">
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-bg-secondary border-y border-[rgba(148,163,184,0.12)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="card-dark rounded-2xl p-7">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky">Core Features</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-light">
              {service.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-dark rounded-2xl p-7">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-highlight">Deliverables</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Have a Web Application Idea?"
        description="Let's map out the core modules, user roles, and scalable stack together."
        buttonLabel="Start Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
