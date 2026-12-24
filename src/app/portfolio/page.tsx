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
        title="Concept & Demonstration Showcase"
        description="A curated set of internal demonstration concepts illustrating how we approach websites, web applications, e-commerce platforms, and custom business software."
      />

      <section className="bg-bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioShowcase />
        </div>
      </section>

      <CtaBand
        eyebrow="Your Project Next"
        heading="Want to Build Something Tailored to Your Brand?"
        description="Share your vision and let's turn your concept into a working, maintainable digital product."
        buttonLabel="Let's Discuss Your Project"
        buttonHref="/contact"
      />
    </>
  );
}
