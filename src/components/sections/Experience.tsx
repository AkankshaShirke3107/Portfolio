"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

const RESPONSIBILITIES = [
  "Built FastAPI backend systems with scalable REST API architecture",
  "Integrated frontend & backend workflows for production applications",
  "Developed and deployed scalable APIs with structured validation",
  "Worked on AI-enabled applications using LangChain & LangGraph",
  "Implemented automation systems and data processing pipelines",
  "Used Git, Docker, and AWS workflows for deployment",
];

const TECH_USED = [
  "Python",
  "FastAPI",
  "LangChain",
  "LangGraph",
  "Docker",
  "Git",
  "AWS",
  "REST APIs",
];

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          label="// Experience"
          title="Professional journey"
        />

        {/* Timeline */}
        <GSAPReveal className="relative" stagger={0.12}>
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-border-light to-transparent" />

          {/* Experience Entry */}
          <div className="relative pl-8 md:pl-20">
            {/* Timeline dot */}
            <div className="absolute left-0 md:left-8 top-1 w-3 h-3 -translate-x-[6px] rounded-full bg-accent shadow-[0_0_12px_rgba(77,124,255,0.4)]" />

            {/* Date badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-md bg-accent/10 border border-accent/20">
              <span className="text-xs font-medium text-accent">
                Feb 2026 — Apr 2026
              </span>
            </div>

            {/* Content card */}
            <div className="p-6 md:p-8 rounded-xl bg-bg-surface border border-border hover:border-border-light transition-colors duration-300">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-h3">Full Stack / Backend Intern</h3>
                  <p className="text-body text-accent mt-1">
                    Innomatics Research Labs
                  </p>
                </div>
                <span className="text-caption text-text-muted shrink-0">
                  Hyderabad, India
                </span>
              </div>

              {/* Responsibilities */}
              <ul className="space-y-3 mb-6">
                {RESPONSIBILITIES.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tech used */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                {TECH_USED.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-md bg-bg-surface-light border border-border text-text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </GSAPReveal>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}
