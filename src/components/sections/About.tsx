"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

const STATS = [
  { value: "8+", label: "Projects Built" },
  { value: "6+", label: "Technologies" },
  { value: "9.3", label: "CGPA" },
  { value: "1", label: "Research Paper" },
];

const TECH_HIGHLIGHTS = [
  "React.js",
  "Next.js",
  "FastAPI",
  "Python",
  "TypeScript",
  "PostgreSQL",
  "Docker",
  "LangChain",
];

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          label="// About"
          title="Building with purpose & precision"
          description="Computer Engineering student with a passion for building scalable, production-ready applications that solve real problems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Narrative — 3 columns */}
          <GSAPReveal className="lg:col-span-3 space-y-6">
            <p className="text-body-lg text-text-secondary">
              I&apos;m Akanksha Shirke, a Computer Engineering student at Ajeenkya DY Patil
              School of Engineering, Pune. I specialize in full stack web development with
              a focus on building intelligent, scalable applications that combine modern
              frontend engineering with robust backend architecture.
            </p>
            <p className="text-body text-text-secondary">
              My work spans across React.js and Next.js frontends, FastAPI and Node.js
              backends, PostgreSQL databases, and AI-powered systems using NLP, RAG
              pipelines, and LangChain. I&apos;ve built everything from legal AI platforms
              to event-sourced CRM systems to predictive healthcare applications.
            </p>
            <p className="text-body text-text-secondary">
              What drives me is the intersection of engineering and impact — building
              production-quality systems that are architecturally sound, performant, and
              solve meaningful real-world challenges.
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 pt-4">
              {TECH_HIGHLIGHTS.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-medium rounded-md bg-bg-surface-light border border-border text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </GSAPReveal>

          {/* Stats — 2 columns */}
          <GSAPReveal
            className="lg:col-span-2 grid grid-cols-2 gap-4"
            stagger={0.15}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center p-6 rounded-xl bg-bg-surface border border-border hover:border-border-light transition-colors duration-300"
              >
                <span className="text-h1 gradient-text font-bold">
                  {stat.value}
                </span>
                <span className="text-caption mt-2 text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </GSAPReveal>
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}
