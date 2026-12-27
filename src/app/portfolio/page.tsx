import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { PortfolioShowcase } from "@/components/portfolio/PortfolioShowcase";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore SAIVORA TECHNOLOGIES demonstration and concept projects showcasing our web, e-commerce, dashboard, and custom software capabilities.",
  alternates: {
    canonical: "/portfolio",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our Work & Concept Showcase"
        description="A curated collection of demonstration and concept projects illustrating our approach to websites, web applications, e-commerce platforms, and custom business software."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      />

      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioShowcase />
        </div>
      </section>

      <CtaBand
        eyebrow="Your Project Next"
        heading="Have an Idea? Let's Build Something Great Together."
        description="Share your vision and let's turn your concept into a working, maintainable digital product."
        buttonLabel="Start Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
