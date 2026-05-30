"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

export function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          label="// Education"
          title="Academic background"
        />

        <GSAPReveal stagger={0.1}>
          <div className="relative p-6 md:p-8 rounded-xl bg-bg-surface border border-border hover:border-border-light transition-colors duration-300 max-w-2xl">
            {/* Accent bar */}
            <div className="absolute top-0 left-0 w-1 h-full rounded-l-xl bg-gradient-to-b from-accent to-accent-purple" />

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h3 className="text-h3">B.E. Computer Engineering</h3>
                <p className="text-body text-text-secondary mt-1">
                  Ajeenkya DY Patil School of Engineering
                </p>
                <p className="text-caption mt-1">Pune, Maharashtra</p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                <span className="px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-xs font-medium text-accent">
                  2023 — 2027
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-h2 gradient-text font-bold">
                    9.3
                  </span>
                  <span className="text-caption">CGPA</span>
                </div>
              </div>
            </div>

            {/* Coursework highlights */}
            <div className="mt-6 pt-4 border-t border-border">
              <p className="text-xs text-text-muted uppercase tracking-wider mb-3">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Data Structures & Algorithms",
                  "Database Management Systems",
                  "Operating Systems",
                  "Computer Networks",
                  "Machine Learning",
                  "Web Development",
                  "Software Engineering",
                ].map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1 text-xs rounded-md bg-bg-surface-light border border-border text-text-muted"
                  >
                    {course}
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
