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
      <div className="mb-8 rounded-2xl border border-blue/20 bg-surface px-5 py-4 text-sm text-ink sm:flex sm:items-center sm:justify-between sm:gap-4">
        <p className="leading-relaxed">
          <span className="font-semibold text-navy">Transparency Note:</span> The projects
          below are internal{" "}
          <span className="font-semibold text-blue">concept and demo projects</span>{" "}
          created to demonstrate our design and engineering capabilities. They are not
          presented as completed client engagements.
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
                  ? "border-navy bg-navy text-pearl shadow-sm"
                  : "border-border-soft bg-pearl text-muted hover:border-teal/50 hover:text-ink"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-soft bg-surface px-6 py-16 text-center">
          <h3 className="text-lg font-bold text-ink">
            No {activeCategory.toLowerCase()} concepts published yet
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Additional verified projects and demonstrations will be added to this category
            as they become available.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All Projects")}
            className="mt-5 inline-flex items-center rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-pearl hover:bg-navy-light"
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
              transition={{ duration: 0.3 }}
              className="card-surface card-surface-hover flex h-full flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative">
                <ProjectVisual theme={project.visualTheme} />
                <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-navy/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#75E8DF] backdrop-blur-sm">
                  {project.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue">
                  {project.category}
                </span>
                <h3 className="mt-1.5 text-xl font-bold text-ink">{project.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-soft bg-surface px-2.5 py-1 text-[11px] font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6 flex items-center justify-between gap-3 border-t border-border-soft/80">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-teal-dark"
                  >
                    View Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue hover:underline"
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm"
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
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-soft bg-pearl shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border-soft bg-pearl/95 px-6 py-4 backdrop-blur-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#75E8DF]">
                    {selectedProject.label}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue">
                    {selectedProject.category}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-soft text-ink transition-colors hover:bg-surface"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ProjectVisual theme={selectedProject.visualTheme} />

              <div className="p-6 sm:p-8">
                <h2
                  id="project-modal-title"
                  className="text-2xl font-bold text-ink sm:text-3xl"
                >
                  {selectedProject.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {selectedProject.overview}
                </p>

                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                    Main Features
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                    Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-soft bg-surface px-3 py-1 text-xs font-medium text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-border-soft pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <Link
                    href="/contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-[#19c4b9]"
                  >
                    Discuss a Similar Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-soft px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface"
                    >
                      Visit Live Website
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-muted">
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
