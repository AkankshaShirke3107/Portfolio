"use client";

import { useState } from "react";
import { PROJECTS, CATEGORIES } from "@/data/projects";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

const secondary = PROJECTS.filter((p) => !p.featured);

export function AllProjects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? secondary
      : secondary.filter((p) => p.category === activeFilter);

  return (
    <section className="relative py-28">
      <div className="section-container">
        <GSAPReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-mono text-accent uppercase tracking-widest text-xs">
                {"// All Projects"}
              </span>
              <h2 className="text-h2 mt-3">More work</h2>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setActiveFilter(cat.value)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeFilter === cat.value
                      ? "bg-accent/15 text-accent border border-accent/30"
                      : "text-text-secondary hover:text-text-primary border border-transparent hover:border-border"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </GSAPReveal>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, idx) => (
            <GSAPReveal key={project.id} delay={idx * 0.06}>
              <div className="group relative flex flex-col h-full p-6 rounded-xl bg-bg-surface border border-border hover:border-border-light transition-all duration-300">
                {/* Category */}
                <span className="text-xs font-medium text-accent/70 mb-3 uppercase tracking-wider">
                  {project.category === "fullstack"
                    ? "Full Stack"
                    : project.category === "ai"
                    ? "AI / NLP"
                    : project.category === "ml"
                    ? "ML / CV"
                    : project.category}
                </span>

                <h3 className="text-h3 text-base font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">
                  {project.tagline}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs rounded bg-bg-surface-light border border-border text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 5 && (
                    <span className="px-2 py-0.5 text-xs rounded bg-bg-surface-light border border-border text-text-muted">
                      +{project.techStack.length - 5}
                    </span>
                  )}
                </div>

                {/* Links */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors duration-200"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  View Source
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </div>
            </GSAPReveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-text-secondary">No projects in this category yet.</p>
          </div>
        )}
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}
