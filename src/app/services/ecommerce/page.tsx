import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, CreditCard, PackageCheck, Search, ShoppingCart } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { CtaBand } from "@/components/home/CtaBand";
import { getServiceById } from "@/config/services";

const service = getServiceById("ecommerce");

export const metadata: Metadata = {
  title: service.title,
  description: service.shortDescription,
  alternates: { canonical: service.href },
};

const journey = [
  { icon: Search, step: "01", title: "Discovery", text: "Clean categories, search, filters, and crisp product cards." },
  { icon: ShoppingCart, step: "02", title: "Cart Experience", text: "Fast slide-over or dedicated cart with quantity controls." },
  { icon: CreditCard, step: "03", title: "Checkout", text: "Integration-ready flows for trusted payment gateways." },
  { icon: PackageCheck, step: "04", title: "Order Ops", text: "Structured inventory, fulfillment, and status management." },
];

export default function EcommercePage() {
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

      {/* Storefront Flow */}
      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map(({ icon: StepIcon, step, title, text }, idx) => (
              <Reveal key={title} delay={idx * 0.04}>
                <div className="card-dark h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/30 bg-accent/12 text-highlight">
                      <StepIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-xs font-bold text-sky">{step}</span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-ink-light">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="gradient-border-panel overflow-hidden p-2">
                <div className="overflow-hidden rounded-xl">
                  <ProjectVisual theme="ecommerce" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-6">
              <h2 className="text-3xl font-bold text-ink-light">Built for Mobile Buyers &amp; Smooth Operations</h2>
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
                  Launch Your Online Store
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to Sell Online With Confidence?"
        description="Tell us about your product catalog and checkout requirements to get started."
        buttonLabel="Get a Free Consultation"
        buttonHref="/contact"
      />
    </>
  );
}
