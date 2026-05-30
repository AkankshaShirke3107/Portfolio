"use client";

import { useState } from "react";
import { PROJECTS, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

const featured = PROJECTS.filter((p) => p.featured);

export function FeaturedProjects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="projects" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          label="// Featured Work"
          title="Flagship projects"
          description="Production-grade applications built with modern architectures, scalable backends, and intelligent AI systems."
        />

        <div className="space-y-6">
          {featured.map((project, idx) => (
            <GSAPReveal key={project.id} delay={idx * 0.08}>
              <FeaturedCard
                project={project}
                isExpanded={expandedId === project.id}
                onToggle={() =>
                  setExpandedId(
                    expandedId === project.id ? null : project.id
                  )
                }
              />
            </GSAPReveal>
          ))}
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}

function FeaturedCard({
  project,
  isExpanded,
  onToggle,
}: {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${
        isExpanded
          ? "border-accent/30 bg-bg-surface"
          : "border-border hover:border-border-light bg-bg-surface/50"
      }`}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Main content */}
      <div className="relative p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          {/* Left side */}
          <div className="flex-1 min-w-0">
            {/* Category badge */}
            <span className="inline-block px-2.5 py-1 text-xs font-medium rounded-md bg-accent/10 text-accent border border-accent/20 mb-4">
              {project.category === "fullstack"
                ? "Full Stack"
                : project.category === "ai"
                ? "AI / NLP"
                : project.category.toUpperCase()}
            </span>

            <h3 className="text-h2 mb-2">{project.title}</h3>
            <p className="text-body text-accent/80 font-medium mb-3">
              {project.tagline}
            </p>
            <p className="text-body text-text-secondary leading-relaxed max-w-2xl">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mt-5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-md bg-bg-surface-light border border-border text-text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex lg:flex-col items-center gap-3 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-border text-text-secondary hover:text-text-primary hover:border-border-light transition-colors duration-200"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Code
            </a>
            <button
              onClick={onToggle}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-accent/30 text-accent hover:bg-accent/10 transition-colors duration-200"
            >
              {isExpanded ? "Less" : "Details"}
              <svg
                className={`w-3 h-3 transition-transform duration-300 ${
                  isExpanded ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Expanded details */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isExpanded ? "max-h-[600px] opacity-100 mt-8" : "max-h-0 opacity-0"
          }`}
        >
          <div className="pt-6 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Architecture */}
              {project.architecture && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                    Architecture
                  </h4>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              )}

              {/* Key Highlights */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {project.highlights.slice(0, 4).map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                  Challenges Solved
                </h4>
                <ul className="space-y-2">
                  {project.challenges.map((c, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-accent-purple shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
