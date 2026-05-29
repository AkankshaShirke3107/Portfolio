'use client';

import GSAPReveal from '@/components/GSAPReveal';

export default function Skills() {
  const categories = [
    {
      title: 'Frontend',
      color: 'bg-[var(--blue)]',
      skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES2024)', 'Tailwind CSS', 'Framer Motion', 'HTML5 / CSS3', 'Vite']
    },
    {
      title: 'Backend',
      color: 'bg-[var(--purple)]',
      skills: ['FastAPI', 'Python', 'Node.js', 'Express.js', 'REST APIs', 'Pydantic', 'SQLAlchemy']
    },
    {
      title: 'AI & Machine Learning',
      color: 'bg-[#a78bfa]',
      skills: ['LangChain', 'LangGraph', 'RAG Architecture', 'pgvector', 'Gemini API', 'Groq', 'XAI / ML']
    },
    {
      title: 'Databases',
      color: 'bg-[#10b981]',
      skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Alembic', 'Firebase']
    },
    {
      title: 'DevOps & Cloud',
      color: 'bg-[#f59e0b]',
      skills: ['Docker', 'AWS', 'Git', 'GitHub Actions', 'Postman', 'VS Code', 'Figma']
    }
  ];

  return (
    <section id="skills" className="py-[120px] bg-[var(--bg2)] relative z-[2]">
      <div className="max-w-[1160px] mx-auto px-10">
        
        <GSAPReveal>
          <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">Expertise</div>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] mb-4 font-sans">
            Technical Arsenal
          </h2>
          <p className="text-[0.95rem] text-[var(--dim)] max-w-[560px] leading-[1.7]">
            A curated stack of modern technologies — chosen for performance, scalability, and developer experience.
          </p>
        </GSAPReveal>

        <div className="mt-[60px] space-y-12">
          {categories.map((category, idx) => (
            <GSAPReveal key={idx} delay={0.1}>
              <div>
                <div className="flex items-center gap-3 mb-5 font-mono text-[0.7rem] text-[var(--blue)] tracking-[0.15em] uppercase">
                  {category.title}
                  <div className="flex-1 h-[1px] bg-[var(--border)]"></div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <GSAPReveal stagger className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, i) => (
                      <div 
                        key={i} 
                        className="reveal-item flex items-center gap-2 px-4 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-[0.8rem] text-[var(--dim)] font-medium transition-all duration-250 hover:border-[var(--blue)] hover:text-white hover:bg-[rgba(79,142,247,0.06)] hover:-translate-y-0.5 cursor-default"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${category.color}`}></span>
                        {skill}
                      </div>
                    ))}
                  </GSAPReveal>
                </div>
              </div>
            </GSAPReveal>
          ))}
        </div>
        
      </div>
    </section>
  );
}
