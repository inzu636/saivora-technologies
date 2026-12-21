import type { Metadata } from "next";
import { CheckCircle2, Compass, Target } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/CtaBand";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SAIVORA TECHNOLOGIES—our mission, vision, core values, and practical approach to building modern digital solutions.",
  alternates: {
    canonical: "/about",
  },
};

const approachPoints = [
  {
    title: "Understanding Actual Business Requirements",
    description:
      "We begin by listening to your goals, users, and workflows so technical decisions reflect real priorities rather than guesswork.",
  },
  {
    title: "Building Practical Solutions",
    description:
      "We prioritize clean, usable, maintainable software focused on solving today's problems without unnecessary complexity.",
  },
  {
    title: "Using Appropriate Technologies",
    description:
      "We recommend modern, dependable tools aligned with your product's scope, budget, performance needs, and long-term maintenance.",
  },
  {
    title: "Maintaining Quality",
    description:
      "Structured TypeScript code, responsive layouts, accessibility basics, and testing are built into our workflow from the start.",
  },
  {
    title: "Providing Transparent Communication",
    description:
      "You receive honest progress updates, straightforward documentation, and clear explanations at every milestone.",
  },
  {
    title: "Supporting Clients After Delivery",
    description:
      "Launch is the beginning of a digital product's life. We remain available for ongoing updates, improvements, and technical care.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="About SAIVORA TECHNOLOGIES"
        description="Technology with Purpose — helping businesses grow through modern websites, dependable software, and meaningful digital solutions."
      />

      {/* Who We Are */}
      <section className="bg-pearl py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who We Are"
              title="Purposeful Technology for Modern Businesses"
            />
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 text-[15px] leading-relaxed text-muted sm:text-base lg:col-span-7">
            <p>
              <strong className="font-semibold text-ink">SAIVORA TECHNOLOGIES</strong> is
              an emerging IT services and software development company dedicated to
              building clear, scalable, and trustworthy digital products for businesses.
            </p>
            <p>
              Our capabilities span professional website development, custom software
              engineering, full-stack web applications, e-commerce platforms, UI/UX design,
              digital marketing fundamentals, practical AI integration, and ongoing
              maintenance.
            </p>
            <p>
              We believe credible technology partnerships are built on honesty, thoughtful
              execution, and respect for your business goals—without inflated promises or
              unnecessary jargon.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="card-surface h-full rounded-3xl p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal/15 text-teal-dark">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-2xl font-bold text-ink">Our Mission</h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  To help businesses solve problems and grow through accessible, reliable
                  and innovative technology solutions.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-navy p-8 text-pearl shadow-[0_20px_50px_-24px_rgba(20,36,58,0.55)] sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple/25 text-[#B4A9F7]">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-2xl font-bold text-pearl">Our Vision</h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  To become a trusted technology partner for businesses by delivering
                  meaningful digital experiences and scalable solutions.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-pearl py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Core Values"
            title="Principles That Guide Our Work"
            description="Every decision—from how we architect code to how we communicate timelines—is anchored in six core values."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.coreValues.map((value, index) => (
              <Reveal key={value.title} delay={Math.min(index * 0.05, 0.25)}>
                <div className="h-full rounded-2xl border border-border-soft bg-surface p-6 transition-colors hover:border-teal/45">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-blue">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-ink">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose SAIVORA */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose SAIVORA"
            title="How We Deliver Practical Value"
            description="Our working philosophy centers on clarity, engineering discipline, and genuine ownership of your digital future."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {approachPoints.map((point, index) => (
              <Reveal key={point.title} delay={Math.min(index * 0.04, 0.24)}>
                <div className="card-surface h-full rounded-2xl p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-ink">{point.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Start Today"
        heading="Let's Build Something Meaningful Together"
        description="Have a website, software system, or digital idea you want to explore? Tell us about your goals and we will be glad to connect."
        buttonLabel="Get in Touch"
        buttonHref="/contact"
      />
    </>
  );
}
