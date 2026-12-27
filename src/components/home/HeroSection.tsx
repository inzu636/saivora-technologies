"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroVisual } from "@/components/home/HeroVisual";

export function HeroSection() {
  return (
    <section className="bg-hero-atmosphere relative overflow-hidden border-b border-[rgba(148,163,184,0.14)] pt-28 pb-16 sm:pt-34 sm:pb-22 lg:pb-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(165,180,252,0.28)] bg-accent/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
            Your Technology Partner
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-bold leading-[1.07] tracking-tight text-ink-light sm:text-5xl lg:text-[3.4rem]"
          >
            Building Digital Solutions That{" "}
            <span className="text-brand-gradient">Move Your Business Forward.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17.5px]"
          >
            SAIVORA TECHNOLOGIES helps businesses grow with modern websites, custom software,
            intelligent automation and scalable digital solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <ButtonLink href="/contact" variant="primary" size="lg">
              Let&apos;s Discuss Your Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" variant="outline" size="lg">
              Explore Our Services
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.48, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[rgba(148,163,184,0.14)] pt-5 text-xs font-medium text-ink-muted"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
              Clean Architecture &amp; Full Code Ownership
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-accent sm:inline-block" aria-hidden="true" />
            <span>Responsive Across Every Device</span>
            <span className="hidden h-1 w-1 rounded-full bg-sky sm:inline-block" aria-hidden="true" />
            <span>Transparent Milestones</span>
          </motion.div>
        </div>

        {/* Right Custom Technology Illustration */}
        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
