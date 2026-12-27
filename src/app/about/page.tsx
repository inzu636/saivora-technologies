import type { Metadata } from "next";
import { CheckCircle2, Compass, Layers, Target } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { getEnabledExpertise, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover SAIVORA TECHNOLOGIES—our story, mission, vision, values, and technology expertise built around helping businesses grow.",
  alternates: {
    canonical: "/about",
  },
};

const differentiators = [
  {
    title: "Business First, Code Second",
    description:
      "Before recommending frameworks, we focus on understanding your customers, workflows, and practical business priorities.",
  },
  {
    title: "Honest & Transparent",
    description:
      "No fake metrics, no bloated jargon, and clear communication around scope, timelines, trade-offs, and ownership.",
  },
  {
    title: "Clean, Maintainable Architecture",
    description:
      "We write structured TypeScript, modular components, and well-organized APIs so your product stays easy to evolve.",
  },
  {
    title: "Built for Real-World Devices",
    description:
      "Every page and workflow is tested carefully across desktops, laptops, tablets, Android phones, and iPhones.",
  },
];

export default function AboutPage() {
  const expertise = getEnabledExpertise();

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About SAIVORA TECHNOLOGIES"
        description={`${siteConfig.tagline} Based in ${siteConfig.location.full}, we engineer modern websites, custom software, web applications, mobile apps, and intelligent automation.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Our Story */}
      <section className="bg-bg-primary py-18 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our Story"
              title="Purposeful Technology Built Around Real Business Needs"
            />
          </Reveal>
          <Reveal delay={0.06} className="space-y-5 text-[15.5px] leading-relaxed text-ink-muted lg:col-span-7">
            <p>
              <strong className="font-semibold text-ink-light">SAIVORA TECHNOLOGIES</strong>{" "}
              was established with a straightforward belief: growing businesses deserve
              dependable, modern software crafted with the same care and design quality as
              leading global technology companies.
            </p>
            <p>
              Too many businesses struggle with outdated websites, disconnected
              spreadsheets, and rigid tools that slow down daily operations. We bridge that
              gap by combining thoughtful UI/UX design, reliable full-stack engineering, and
              practical workflow automation.
            </p>
            <p>
              We keep our communication honest and transparent—no invented milestones,
              no exaggerated claims, and full ownership of the digital products we build
              with you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-bg-secondary border-y border-[rgba(148,163,184,0.12)] py-18 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="card-dark h-full rounded-2xl p-8 sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-sky/25 bg-sky/10 text-sky">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-ink-light">Our Mission</h2>
              <p className="mt-3.5 text-base leading-relaxed text-ink-muted">
                To empower businesses with accessible, modern, and scalable digital
                solutions that solve real challenges, improve credibility, and support
                long-term growth.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="gradient-border-panel h-full p-8 sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/35 bg-accent/15 text-highlight">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-ink-light">Our Vision</h2>
              <p className="mt-3.5 text-base leading-relaxed text-ink-muted">
                To become a trusted technology partner known for engineering craft,
                transparent collaboration, and digital experiences that stand the test of
                time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-bg-primary py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles That Guide Every Project"
            align="center"
          />

          <div className="mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.coreValues.map((value, index) => (
              <Reveal key={value.title} delay={Math.min(index * 0.03, 0.14)}>
                <div className="card-dark h-full rounded-xl p-6">
                  <span className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-sky">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-ink-light">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-bg-secondary border-y border-[rgba(148,163,184,0.12)] py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="What Makes Us Different"
                title="Thoughtful Execution Over Generic Templates"
                description="Every engagement balances modern aesthetics, solid engineering, and clear business intent."
              />
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {differentiators.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="card-dark h-full rounded-xl p-6">
                    <CheckCircle2 className="h-5 w-5 text-sky" aria-hidden="true" />
                    <h3 className="mt-3.5 text-base font-bold text-ink-light">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Expertise */}
      <section className="bg-bg-primary py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Technology Expertise"
            title="Modern Tools We Engineer With"
            description="Selected carefully based on reliability, performance, ecosystem support, and maintainability."
            align="center"
          />

          <div className="mt-11 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {expertise.map((tech, index) => (
              <Reveal key={tech.name} delay={Math.min(index * 0.025, 0.14)}>
                <div className="card-dark flex h-full flex-col items-center justify-center rounded-xl px-4 py-5 text-center transition-colors hover:border-accent/45">
                  <Layers className="mb-2.5 h-4 w-4 text-sky" aria-hidden="true" />
                  <span className="text-sm font-semibold text-ink-light">{tech.name}</span>
                  <span className="mt-1 text-[11px] text-ink-dim">{tech.category}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work With Us"
        heading="Have an Idea? Let's Build Something Great Together."
        description="Share your project scope or business goals and let's discuss how SAIVORA TECHNOLOGIES can help."
        buttonLabel="Start Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
