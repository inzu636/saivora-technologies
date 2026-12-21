"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroVisual } from "@/components/home/HeroVisual";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="bg-navy-grid relative overflow-hidden border-b border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-teal/35 bg-teal/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#75E8DF]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
            {siteConfig.tagline}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-pearl sm:text-5xl lg:text-[3.5rem]"
          >
            Transforming Ideas Into{" "}
            <span className="text-brand-gradient">Digital Reality.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            We build modern websites, powerful software solutions and innovative digital
            experiences that help businesses grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <ButtonLink href="/services" variant="primary" size="lg">
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-dark" size="lg">
              Let&apos;s Talk
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-slate-300/90 sm:text-[13px]"
          >
            <span>Website &amp; Web App Engineering</span>
            <span className="hidden h-1 w-1 rounded-full bg-teal/60 sm:inline-block" aria-hidden="true" />
            <span>Custom Software &amp; Automation</span>
            <span className="hidden h-1 w-1 rounded-full bg-purple/60 sm:inline-block" aria-hidden="true" />
            <span>AI Integration</span>
          </motion.div>
        </div>

        {/* Right Visual */}
        <div className="lg:col-span-6">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
