"use client";

import { motion } from "framer-motion";
import { Activity, Code2, Cpu, GitBranch, Layers, Lock, Sparkles } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] select-none" aria-hidden="true">
      {/* Controlled subtle ambient glow behind visual */}
      <div
        className="animate-ambient-glow pointer-events-none absolute -inset-4 rounded-[2rem] blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 28%, rgba(99,102,241,0.28), transparent 55%), radial-gradient(circle at 75% 72%, rgba(56,189,248,0.22), transparent 58%)",
        }}
      />

      {/* Main Abstract Architecture Canvas */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="gradient-border-panel relative overflow-hidden p-4 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.85)] sm:p-5"
      >
        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-[rgba(148,163,184,0.14)] pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[rgba(148,163,184,0.15)] bg-bg-primary/80 px-3 py-1 text-[11px] font-medium text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-sky" />
            system.blueprint
          </div>
          <GitBranch className="h-3.5 w-3.5 text-ink-dim" />
        </div>

        {/* Connected Architecture Diagram */}
        <div className="mt-4 grid grid-cols-12 gap-3">
          {/* Left Panel: Pipeline Modules */}
          <div className="col-span-12 space-y-2.5 sm:col-span-5">
            {[
              { icon: Layers, label: "Web & UI Layer", sub: "Next.js • React", color: "text-sky" },
              { icon: Code2, label: "API & Logic", sub: "Node.js • Python", color: "text-accent-hover" },
              { icon: Sparkles, label: "AI Workflows", sub: "Smart Automation", color: "text-sky" },
            ].map(({ icon: ModuleIcon, label, sub, color }, idx) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.14 + idx * 0.08 }}
                className="flex items-center gap-3 rounded-xl border border-[rgba(148,163,184,0.14)] bg-bg-secondary/90 p-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.16)] bg-bg-card">
                  <ModuleIcon className={`h-4 w-4 ${color}`} />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-ink-light">{label}</div>
                  <div className="truncate text-[10.5px] text-ink-dim">{sub}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Panel: Geometric Node Core + Signal Bars */}
          <div className="col-span-12 flex flex-col justify-between rounded-xl border border-[rgba(148,163,184,0.14)] bg-bg-primary/80 p-3.5 sm:col-span-7">
            <div className="flex items-center justify-between text-[11px] font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-sky" />
                Architecture Core
              </span>
              <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-soft">
                Modular
              </span>
            </div>

            {/* Abstract S + Connected Nodes SVG */}
            <div className="my-2 flex items-center justify-center">
              <svg viewBox="0 0 260 150" className="h-[126px] w-full" fill="none">
                <defs>
                  <linearGradient id="hv-s1" x1="60" y1="20" x2="200" y2="90" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                  <linearGradient id="hv-s2" x1="200" y1="60" x2="60" y2="130" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>

                {/* Subtle connection traces */}
                <path d="M24 38H74L92 54" stroke="rgba(56,189,248,0.35)" strokeWidth="1.2" />
                <path d="M236 112H186L168 96" stroke="rgba(99,102,241,0.4)" strokeWidth="1.2" />
                <path d="M24 112H82" stroke="rgba(148,163,184,0.22)" strokeWidth="1" strokeDasharray="3 4" />
                <path d="M178 38H236" stroke="rgba(148,163,184,0.22)" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="130" cy="75" r="56" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
                <circle cx="130" cy="75" r="70" stroke="rgba(99,102,241,0.15)" strokeWidth="1" strokeDasharray="3 5" />

                {/* Endpoint nodes */}
                <circle cx="24" cy="38" r="3.5" fill="#38BDF8" />
                <circle cx="236" cy="38" r="3" fill="#6366F1" />
                <circle cx="24" cy="112" r="3" fill="#6366F1" />
                <circle cx="236" cy="112" r="3.5" fill="#38BDF8" />

                {/* Geometric S emblem */}
                <motion.path
                  initial={{ pathLength: 0, opacity: 0.5 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  d="M99 44L130 25L169 48L153 57L130 43L114 53L156 77L140 86L91 57C87 55 87 50 91 48L99 44Z"
                  fill="url(#hv-s1)"
                />
                <motion.path
                  initial={{ pathLength: 0, opacity: 0.5 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  d="M161 106L130 125L91 102L107 93L130 107L146 97L104 73L120 64L169 93C173 95 173 100 169 102L161 106Z"
                  fill="url(#hv-s2)"
                />
              </svg>
            </div>

            {/* Subtle structural bar indicators (visual only, no fabricated stats) */}
            <div className="flex items-end gap-1.5 pt-1">
              {[38, 62, 48, 78, 56, 86, 68, 92].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${Math.round(h * 0.28)}px`,
                    background:
                      i % 2 === 0
                        ? "rgba(99, 102, 241, 0.55)"
                        : "rgba(56, 189, 248, 0.55)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Clean Bottom Status Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[rgba(148,163,184,0.12)] pt-3 text-[11px] text-ink-muted">
          <div className="flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5 shrink-0 text-sky" />
            <span className="truncate">Security-first</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 shrink-0 text-accent-hover" />
            <span className="truncate">Cloud-ready</span>
          </div>
          <div className="flex items-center justify-end gap-1.5">
            <Layers className="h-3.5 w-3.5 shrink-0 text-sky" />
            <span className="truncate">Built to scale</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
