"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroVisual } from "@/components/home/HeroVisual";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="bg-hero-atmosphere relative overflow-hidden border-b border-[rgba(148,163,184,0.14)] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pb-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(148,163,184,0.2)] bg-bg-secondary/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-soft backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
            {siteConfig.companyName} · {siteConfig.tagline}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-bold leading-[1.06] tracking-tight text-ink-light sm:text-5xl lg:text-[3.55rem]"
          >
            Engineering Digital Solutions That{" "}
            <span className="text-brand-gradient">Move Businesses Forward.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17.5px]"
          >
            SAIVORA TECHNOLOGIES helps businesses transform their ideas into powerful digital
            products through custom software, modern web applications, intelligent automation,
            and scalable technology solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <ButtonLink href="/services" variant="primary" size="lg">
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Let&apos;s Discuss Your Project
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[rgba(148,163,184,0.14)] pt-6 text-xs font-medium text-ink-muted"
          >
            <span>Modern Digital Products</span>
            <span className="hidden h-1 w-1 rounded-full bg-accent sm:inline-block" aria-hidden="true" />
            <span>Business-Focused Engineering</span>
            <span className="hidden h-1 w-1 rounded-full bg-sky sm:inline-block" aria-hidden="true" />
            <span>Scalable Foundations</span>
          </motion.div>
        </div>

        {/* Right Abstract Visual */}
        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
