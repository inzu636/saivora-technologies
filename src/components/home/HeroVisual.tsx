"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Globe, Layers, ShieldCheck, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none pb-2 xl:pb-16" aria-hidden="true">
      {/* Subtle radial glow behind central graphic */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(18,175,165,0.45), transparent 55%), radial-gradient(circle at 70% 65%, rgba(113,97,217,0.5), transparent 55%)",
        }}
      />

      {/* Main Architectural Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex aspect-[1/0.86] w-full flex-col rounded-3xl border border-white/12 bg-[#101D30]/85 p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:p-6"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-teal/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-blue/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-purple/80" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            saivora.architecture
          </div>
        </div>

        {/* Geometric S Vector Core */}
        <div className="relative flex flex-1 items-center justify-center py-2">
          <svg
            viewBox="0 0 360 300"
            className="h-full w-full max-w-[350px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="hero-s-1" x1="65" y1="30" x2="295" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#12AFA5" />
                <stop offset="52%" stopColor="#2864DC" />
                <stop offset="100%" stopColor="#7161D9" />
              </linearGradient>
              <linearGradient id="hero-s-2" x1="295" y1="125" x2="65" y2="270" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7161D9" />
                <stop offset="48%" stopColor="#2864DC" />
                <stop offset="100%" stopColor="#12AFA5" />
              </linearGradient>
              <linearGradient id="hero-ring" x1="40" y1="20" x2="320" y2="280" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#12AFA5" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#2864DC" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#7161D9" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Concentric precision orbits */}
            <circle cx="180" cy="150" r="118" stroke="url(#hero-ring)" strokeWidth="1" strokeDasharray="4 6" />
            <circle cx="180" cy="150" r="88" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />

            {/* Subtle grid ticks */}
            <line x1="24" y1="150" x2="54" y2="150" stroke="rgba(18,175,165,0.4)" strokeWidth="1.5" />
            <line x1="306" y1="150" x2="336" y2="150" stroke="rgba(113,97,217,0.4)" strokeWidth="1.5" />
            <line x1="180" y1="10" x2="180" y2="26" stroke="rgba(40,100,220,0.4)" strokeWidth="1.5" />
            <line x1="180" y1="274" x2="180" y2="290" stroke="rgba(18,175,165,0.4)" strokeWidth="1.5" />

            {/* Central geometric S emblem inspired by brand logo */}
            <motion.path
              initial={{ pathLength: 0, opacity: 0.45 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              d="M118 88L180 51L256 96L225 114L180 87L149 105L231 153L200 171L103 114C96 110 96 100 103 96L118 88Z"
              fill="url(#hero-s-1)"
            />
            <motion.path
              initial={{ pathLength: 0, opacity: 0.45 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              d="M242 212L180 249L104 204L135 186L180 213L211 195L129 147L160 129L257 186C264 190 264 200 257 204L242 212Z"
              fill="url(#hero-s-2)"
            />
            <path
              d="M160 129L200 171L170 189L129 147L160 129Z"
              fill="#FFFFFF"
              fillOpacity="0.18"
            />

            {/* Orbiting nodes */}
            <circle cx="96" cy="67" r="4" fill="#12AFA5" />
            <circle cx="264" cy="233" r="4" fill="#7161D9" />
            <circle cx="290" cy="108" r="3" fill="#2864DC" />
            <circle cx="70" cy="196" r="3" fill="#12AFA5" />
          </svg>
        </div>

        {/* Clean internal bottom bar — never overlaps floating cards */}
        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-teal" />
            Clean Architecture
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-blue" />
            Responsive &amp; Scalable
          </span>
        </div>
      </motion.div>

      {/* Side Floating Service Labels (only xl+ so zero overlap on 1024px laptops) */}
      <motion.div
        initial={{ opacity: 0, x: -14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="animate-float-slow absolute top-16 -left-6 hidden items-center gap-2.5 rounded-xl border border-white/15 bg-[#152842]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md xl:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal/15 text-teal">
          <Globe className="h-4 w-4" />
        </span>
        <div>
          <div className="text-xs font-semibold text-white">Web Platforms</div>
          <div className="text-[10px] text-slate-400">Fast &amp; Responsive</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 14 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.24 }}
        className="animate-float-delayed absolute top-28 -right-5 hidden items-center gap-2.5 rounded-xl border border-white/15 bg-[#152842]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md xl:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple/20 text-[#A79AF5]">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <div className="text-xs font-semibold text-white">AI Integration</div>
          <div className="text-[10px] text-slate-400">Practical Automation</div>
        </div>
      </motion.div>

      {/* Non-overlapping docked service strip below mockup (all viewports < xl, floating offset on xl+) */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 xl:hidden">
        {[
          { icon: Globe, label: "Web Platforms", color: "text-teal" },
          { icon: Code2, label: "Custom Software", color: "text-[#72A0F8]" },
          { icon: Sparkles, label: "AI Integration", color: "text-[#A79AF5]" },
          { icon: Cpu, label: "Modern Stack", color: "text-teal" },
        ].map(({ icon: ItemIcon, label, color }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#152842]/90 px-3 py-2.5 text-xs font-medium text-slate-200 backdrop-blur-sm"
          >
            <ItemIcon className={`h-3.5 w-3.5 shrink-0 ${color}`} />
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* Bottom Floating Cards on xl+ — positioned cleanly BELOW the mockup border */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3 }}
        className="animate-float-delayed absolute bottom-0 left-6 hidden items-center gap-2.5 rounded-xl border border-white/15 bg-[#152842]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md xl:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue/20 text-[#72A0F8]">
          <Code2 className="h-4 w-4" />
        </span>
        <div>
          <div className="text-xs font-semibold text-white">Custom Software</div>
          <div className="text-[10px] text-slate-400">Built to Scale</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.36 }}
        className="animate-float-slow absolute right-6 bottom-1 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#152842]/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md xl:flex"
      >
        <Cpu className="h-4 w-4 text-teal" />
        <span className="text-xs font-semibold text-slate-200">Modern Stack</span>
      </motion.div>
    </div>
  );
}
