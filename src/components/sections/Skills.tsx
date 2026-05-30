"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { GSAPReveal } from "@/components/ui/GSAPReveal";

interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
  accent?: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "◆",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
    accent: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Backend",
    icon: "⬡",
    skills: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs"],
    accent: "from-emerald-500/20 to-green-500/20",
  },
  {
    title: "Databases",
    icon: "◈",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "SQLite"],
    accent: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "DevOps & Cloud",
    icon: "△",
    skills: ["Docker", "Git", "GitHub", "AWS", "Vercel"],
    accent: "from-purple-500/20 to-violet-500/20",
  },
  {
    title: "AI & ML",
    icon: "◎",
    skills: ["LangChain", "LangGraph", "NLP", "RAG", "OCR", "XGBoost", "SHAP"],
    accent: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Tools",
    icon: "⊞",
    skills: ["VS Code", "Postman", "Streamlit", "Jupyter", "Linux"],
    accent: "from-yellow-500/20 to-orange-500/20",
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="section-container">
        <SectionHeading
          label="// Skills"
          title="Technologies & tools"
          description="A curated stack built through real-world projects and production engineering."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_CATEGORIES.map((category, idx) => (
            <GSAPReveal key={category.title} delay={idx * 0.05}>
              <div className="group relative p-6 rounded-xl bg-bg-surface border border-border hover:border-border-light transition-all duration-300 h-full">
                {/* Subtle gradient overlay on hover */}
                <div
                  className={`absolute inset-0 rounded-xl bg-gradient-to-br ${category.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-lg text-accent">{category.icon}</span>
                    <h3 className="text-h3 text-sm font-semibold uppercase tracking-wider text-text-secondary">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skill Tags */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-sm rounded-lg bg-bg/60 border border-border text-text-primary font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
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
