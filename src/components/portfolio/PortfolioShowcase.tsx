"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import { portfolioProjects, projectCategories } from "@/config/portfolio";
import type { PortfolioProject, ProjectCategory } from "@/types";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { cn } from "@/lib/utils";

export function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <div>
      {/* Honest Disclosure Banner */}
      <div className="mb-8 rounded-2xl border border-[rgba(56,189,248,0.22)] bg-bg-secondary px-5 py-4 text-sm text-ink-muted">
        <p className="leading-relaxed">
          <span className="font-semibold text-ink-light">Transparency Note:</span> The
          showcases below are internal{" "}
          <span className="font-semibold text-sky-soft">concept and demo projects</span>{" "}
          created to illustrate our design and engineering capabilities. They are not
          represented as completed client engagements.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2"
      >
        {projectCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
                isActive
                  ? "border-accent bg-accent text-white shadow-[0_6px_18px_-8px_rgba(99,102,241,0.75)]"
                  : "border-[rgba(148,163,184,0.18)] bg-bg-card text-ink-muted hover:border-sky/45 hover:text-ink-light"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[rgba(148,163,184,0.22)] bg-bg-secondary px-6 py-16 text-center">
          <h3 className="text-lg font-bold text-ink-light">
            No {activeCategory.toLowerCase()} concepts published yet
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
            Additional verified projects and demonstrations will be added to this category
            as they become available.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All Projects")}
            className="mt-5 inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            View All Projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="card-dark card-dark-hover group flex h-full flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative overflow-hidden">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ProjectVisual theme={project.visualTheme} />
                </div>
                <span className="absolute top-3 left-3 rounded-full border border-[rgba(56,189,248,0.3)] bg-bg-primary/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-sky-soft backdrop-blur-sm">
                  {project.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sky">
                  {project.category}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-ink-light">{project.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[rgba(148,163,184,0.16)] bg-bg-secondary px-2.5 py-1 text-[11px] font-medium text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[rgba(148,163,184,0.12)] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-light transition-colors hover:text-sky"
                  >
                    View Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky hover:underline"
                    >
                      Live Website
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[rgba(148,163,184,0.22)] bg-bg-secondary shadow-[0_36px_90px_-24px_rgba(0,0,0,0.9)]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(148,163,184,0.15)] bg-bg-secondary/95 px-6 py-4 backdrop-blur-md">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[rgba(56,189,248,0.3)] bg-sky/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-soft">
                    {selectedProject.label}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {selectedProject.category}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.2)] bg-bg-card text-ink-light transition-colors hover:border-sky/50"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ProjectVisual theme={selectedProject.visualTheme} />

              <div className="p-6 sm:p-8">
                <h2
                  id="project-modal-title"
                  className="text-2xl font-bold text-ink-light sm:text-3xl"
                >
                  {selectedProject.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {selectedProject.overview}
                </p>

                <div className="mt-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky-soft">
                    Main Features
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-ink-light"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-sky-soft">
                    Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[rgba(148,163,184,0.18)] bg-bg-card px-3 py-1 text-xs font-medium text-ink-light"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-[rgba(148,163,184,0.14)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href="/contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                  >
                    Discuss a Similar Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.2)] px-4 py-2.5 text-sm font-medium text-ink-light hover:border-sky/50"
                    >
                      Visit Live Website
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-ink-dim">
                      Internal concept preview — no external live URL.
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
