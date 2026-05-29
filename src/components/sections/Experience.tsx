'use client';

import GSAPReveal from '@/components/GSAPReveal';

export default function Experience() {
  return (
    <section id="experience" className="py-[100px] bg-[var(--bg2)] relative z-[2]">
      <div className="max-w-[1160px] mx-auto px-10">
        
        <GSAPReveal>
          <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">Experience</div>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] mb-4 font-sans">
            Where I&apos;ve built
          </h2>
          <p className="text-[0.95rem] text-[var(--dim)] max-w-[560px] leading-[1.7]">
            Real-world engineering experience across full stack development and AI-powered backend systems.
          </p>
        </GSAPReveal>

        <div className="mt-[50px]">
          <GSAPReveal delay={0.2}>
            <div className="glass hover:border-[var(--blue)] transition-colors duration-300 rounded-2xl p-8 md:p-10 relative overflow-hidden group">
              {/* Left Gradient Line */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--blue)] to-[var(--purple)]"></div>
              
              <div className="flex flex-col md:flex-row justify-between md:items-start mb-5 gap-3 md:gap-0">
                <div>
                  <h3 className="font-sans text-[1.15rem] font-bold mb-1">Full Stack & Backend Engineering Intern</h3>
                  <div className="text-[0.85rem] text-[var(--blue)] font-semibold">Innomatics Research Labs</div>
                </div>
                <div className="font-mono text-[0.72rem] text-[var(--dim)] px-2.5 py-1 border border-[var(--border)] rounded-full whitespace-nowrap w-fit">
                  Feb 2026 – Apr 2026
                </div>
              </div>
              
              <ul className="flex flex-col gap-2 list-none">
                {[
                  'Architected and built production-ready <strong class="text-white">FastAPI</strong> backend systems with async endpoints and Pydantic validation',
                  'Integrated frontend and backend workflows, establishing clean API contracts across React and FastAPI layers',
                  'Developed scalable REST APIs with rate limiting, JWT authentication, and structured error handling',
                  'Built AI-enabled applications leveraging <strong class="text-white">LangChain</strong> and <strong class="text-white">LangGraph</strong> for orchestrated agentic workflows',
                  'Implemented automation systems using multi-agent state machines and deterministic LLM fallback pipelines',
                  'Worked within Git-based team workflows, Docker containerization, and AWS deployment pipelines'
                ].map((item, i) => (
                  <li key={i} className="text-[0.88rem] text-[var(--dim)] pl-5 relative leading-[1.6]">
                    <span className="absolute left-0 text-[var(--blue)] font-bold">›</span>
                    <span dangerouslySetInnerHTML={{ __html: item }} />
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-1.5 mt-5">
                {['FastAPI', 'Python', 'LangChain', 'LangGraph', 'React.js', 'Docker', 'AWS', 'Git', 'PostgreSQL'].map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 bg-[rgba(79,142,247,0.08)] border border-[rgba(79,142,247,0.2)] rounded-full text-[0.7rem] text-[var(--blue2)] font-medium font-mono">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </GSAPReveal>
        </div>
        
      </div>
    </section>
  );
}
