"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

interface Achievement {
  title: string;
  organization: string;
  description: string;
  type: "research" | "award" | "certification";
  icon: string;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    title: "IEEE AIC 2025 Research Paper",
    organization: "IEEE Conference",
    description:
      "Published research paper at the IEEE Artificial Intelligence Conference 2025, demonstrating academic contribution to the AI research community.",
    type: "research",
    icon: "📄",
  },
  {
    title: "1st Place — MindSpark Project Expo",
    organization: "MindSpark",
    description:
      "Won first place at MindSpark Project Expo for demonstrating exceptional project engineering, innovation, and technical execution.",
    type: "award",
    icon: "🏆",
  },
  {
    title: "Python for Data Science",
    organization: "NPTEL — IIT Madras",
    description:
      "Completed NPTEL certification from IIT Madras covering Python programming, data analysis, and data science fundamentals.",
    type: "certification",
    icon: "🎓",
  },
  {
    title: "NLP & Computer Vision",
    organization: "NPTEL — IIT Guwahati",
    description:
      "Completed NPTEL certification from IIT Guwahati covering Natural Language Processing and Computer Vision techniques.",
    type: "certification",
    icon: "🎓",
  },
];

const TYPE_STYLES = {
  research: "border-accent/30 bg-accent/5",
  award: "border-amber-500/30 bg-amber-500/5",
  certification: "border-emerald-500/30 bg-emerald-500/5",
};

const TYPE_LABELS = {
  research: "Research",
  award: "Award",
  certification: "Certification",
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          label="// Achievements"
          title="Recognition & certifications"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((achievement, idx) => (
            <GSAPReveal key={achievement.title} delay={idx * 0.08}>
              <div className="group relative p-6 rounded-xl bg-bg-surface border border-border hover:border-border-light transition-colors duration-300 h-full">
                {/* Type badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{achievement.icon}</span>
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full border ${
                      TYPE_STYLES[achievement.type]
                    }`}
                  >
                    {TYPE_LABELS[achievement.type]}
                  </span>
                </div>

                <h3 className="text-h3 text-base font-semibold mb-1">
                  {achievement.title}
                </h3>
                <p className="text-mono text-accent text-xs mb-3">
                  {achievement.organization}
                </p>
                <p className="text-body text-text-secondary text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </div>
            </GSAPReveal>
          ))}
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}
