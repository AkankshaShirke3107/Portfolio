'use client';

import { motion } from 'framer-motion';
import GSAPReveal from '@/components/GSAPReveal';

export default function Projects() {
  return (
    <section id="projects" className="py-[120px] relative z-[2]">
      <div className="max-w-[1160px] mx-auto px-10">
        
        <GSAPReveal>
          <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">Work</div>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] mb-4 font-sans">
            Projects that matter
          </h2>
          <p className="text-[0.95rem] text-[var(--dim)] max-w-[560px] leading-[1.7]">
            Production-grade applications built with rigorous engineering. Every system designed for real-world impact.
          </p>
        </GSAPReveal>

        {/* FEATURED: NYAAYPATH */}
        <div className="mt-[72px]">
          <GSAPReveal delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-[60px] items-center mb-20 pb-20 border-b border-[var(--border)]">
              
              <div className="order-2 md:order-1">
                <div className="inline-block px-2.5 py-1 bg-[rgba(139,92,246,0.12)] border border-[rgba(139,92,246,0.3)] rounded-full text-[0.65rem] text-[var(--purple2)] font-semibold tracking-[0.1em] uppercase mb-3.5">
                  ⚖ Flagship Project
                </div>
                <h3 className="font-sans text-[1.6rem] font-extrabold tracking-[-0.02em] leading-[1.2] mb-3">NyaayPath AI</h3>
                <p className="text-[0.88rem] text-[var(--dim)] leading-[1.75] mb-5">
                  An end-to-end, production-grade <strong className="text-white font-semibold">legal technology platform</strong> for the Indian Justice System. 
                  Translates natural language complaints into actionable legal procedures, 
                  step-by-step guidance, and <strong className="text-white font-semibold">court-ready documents</strong> — bridging the gap between legal jargon and common citizens.
                </p>
                <ul className="flex flex-col gap-1.5 mb-6 list-none">
                  {[
                    'Multi-phase LangGraph StateGraph agent: INTAKE → ANALYSIS → GUIDANCE with predictable state transitions',
                    'Jurisdiction resolver dynamically maps disputes to District / State / NCDRC forums based on claim value',
                    'Court-ready 8-section AI complaint drafts modeled on Consumer Protection Act 2019, Section 35',
                    'LRU-cached RAG pipeline with HNSW-indexed pgvector, cutting retrieval from 4.5s to ~0ms warm',
                    'Dual-language (English + Hindi) support with Gemini → Groq fallback in ~500ms',
                    'Freemium JWT auth with anonymous-to-registered session consolidation'
                  ].map((item, i) => (
                    <li key={i} className="text-[0.82rem] text-[var(--dim)] pl-4 relative">
                      <span className="absolute left-0 text-[var(--blue)] text-[0.7rem] top-[2px]">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['React (v19)', 'Vite', 'FastAPI', 'PostgreSQL', 'pgvector', 'LangGraph', 'LangChain', 'ReportLab', 'Gemini', 'Groq', 'Alembic', 'Docker'].map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 bg-[var(--bg3)] border border-[var(--border)] rounded-md font-mono text-[0.68rem] text-[var(--dim)]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2.5">
                  <motion.a 
                    whileHover={{ y: -2, boxShadow: '0 0 30px rgba(79,142,247,0.4)' }}
                    href="https://github.com/AkankshaShirke3107" target="_blank" rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 px-4 py-2 bg-[var(--blue)] border border-[var(--blue)] text-black rounded-lg text-[0.78rem] font-semibold transition-all shadow-[0_0_15px_rgba(79,142,247,0.2)]"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                    View on GitHub
                  </motion.a>
                  <motion.a 
                    whileHover={{ y: -2, borderColor: 'var(--blue)', color: 'var(--blue)' }}
                    href="#" 
                    className="flex items-center gap-1.5 px-4 py-2 bg-transparent border border-[var(--border2)] text-white rounded-lg text-[0.78rem] font-semibold transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    Live Demo
                  </motion.a>
                </div>
              </div>
              
              <motion.div 
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="order-1 md:order-2 glow-border glass-strong rounded-2xl p-8 min-h-[280px] flex items-center justify-center relative overflow-hidden group"
              >
                <div className="absolute top-4 right-5 font-mono text-[0.65rem] text-[var(--dim2)] tracking-[0.1em]">01 / FLAGSHIP</div>
                <div className="text-center relative z-10">
                  <motion.div 
                    initial={{ y: 0 }}
                    whileHover={{ y: -5 }}
                    className="text-5xl mb-3 drop-shadow-[0_0_20px_rgba(79,142,247,0.3)]"
                  >
                    ⚖️
                  </motion.div>
                  <div className="font-mono text-[0.72rem] text-[var(--dim2)] leading-[2]">
                    <div className="text-[var(--blue)]">→ INTAKE phase active</div>
                    <div>pgvector HNSW indexed</div>
                    <div className="text-[var(--purple2)]">Gemini + Groq fallback</div>
                    <div>8-section legal drafts</div>
                    <div className="text-[var(--accent)]">Dual-language: EN + HI</div>
                  </div>
                </div>
              </motion.div>
              
            </div>
          </GSAPReveal>

          {/* FEATURED: DRISHTI POSHAN */}
          <GSAPReveal delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-10 md:gap-[60px] items-center mb-20">
              
              <motion.div 
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass rounded-2xl p-8 min-h-[280px] flex items-center justify-center relative overflow-hidden group"
              >
                <div className="absolute top-4 right-5 font-mono text-[0.65rem] text-[var(--dim2)] tracking-[0.1em]">02 / AI HEALTH</div>
                <div className="text-center relative z-10">
                  <motion.div 
                    initial={{ y: 0 }}
                    whileHover={{ y: -5 }}
                    className="text-5xl mb-3 drop-shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                  >
                    🥗
                  </motion.div>
                  <div className="font-mono text-[0.72rem] text-[var(--dim2)] leading-[2]">
                    <div className="text-[var(--purple2)]">→ AI nutrition analysis</div>
                    <div>personalized insights</div>
                    <div className="text-[var(--blue)]">health data visualization</div>
                  </div>
                </div>
              </motion.div>

              <div>
                <div className="inline-block px-2.5 py-1 bg-[rgba(79,142,247,0.1)] border border-[rgba(79,142,247,0.25)] rounded-full text-[0.65rem] text-[var(--blue2)] font-semibold tracking-[0.1em] uppercase mb-3.5">
                  🥗 AI Health
                </div>
                <h3 className="font-sans text-[1.6rem] font-extrabold tracking-[-0.02em] leading-[1.2] mb-3">Drishti Poshan</h3>
                <p className="text-[0.88rem] text-[var(--dim)] leading-[1.75] mb-5">
                  An AI-enabled nutrition and healthcare platform focused on smart dietary analysis and personalized recommendations. 
                  Empowers users with intelligent health insights through a clean, accessible interface.
                </p>
                <ul className="flex flex-col gap-1.5 mb-6 list-none">
                  {[
                    'AI-powered nutritional analysis engine with personalized recommendation pipeline',
                    'Smart dietary tracking with intelligent pattern recognition and health insights',
                    'User-centric interface designed for accessibility and ease of daily use',
                    'Healthcare data visualization with dynamic reporting dashboards'
                  ].map((item, i) => (
                    <li key={i} className="text-[0.82rem] text-[var(--dim)] pl-4 relative">
                      <span className="absolute left-0 text-[var(--blue)] text-[0.7rem] top-[2px]">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['React.js', 'Python', 'FastAPI', 'AI/ML', 'MongoDB', 'Tailwind CSS'].map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 bg-[var(--bg3)] border border-[var(--border)] rounded-md font-mono text-[0.68rem] text-[var(--dim)]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2.5">
                  <motion.a 
                    whileHover={{ y: -2, boxShadow: '0 0 30px rgba(79,142,247,0.4)' }}
                    href="https://github.com/AkankshaShirke3107" target="_blank" rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 px-4 py-2 bg-[var(--blue)] border border-[var(--blue)] text-black rounded-lg text-[0.78rem] font-semibold transition-all shadow-[0_0_15px_rgba(79,142,247,0.2)]"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                    View on GitHub
                  </motion.a>
                </div>
              </div>
              
            </div>
          </GSAPReveal>
        </div>

        {/* PROJECTS GRID */}
        <GSAPReveal>
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-sans text-[1rem] font-bold text-[var(--dim)]">More Projects</h3>
            <a href="https://github.com/AkankshaShirke3107" target="_blank" rel="noopener noreferrer" className="text-[0.78rem] text-[var(--blue)] font-semibold hover:text-[var(--white)] transition-colors">
              View all on GitHub →
            </a>
          </div>
        </GSAPReveal>
        
        <GSAPReveal stagger>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-[var(--border)] border border-[var(--border)] rounded-2xl overflow-hidden">
            {[
              { icon: '🚦', title: 'Smart Traffic Light Control System', desc: 'Research-based intelligent traffic management using ultrasonic sensors for real-time vehicle density analysis and adaptive signal control. Published at IEEE AIC 2025.', tags: ['Python', 'Embedded Systems', 'IEEE Research'] },
              { icon: '🧠', title: 'Explainable AI — Student Performance', desc: 'XAI system predicting academic outcomes and identifying at-risk students with transparent, interpretable explanations. Combines predictive accuracy with full model explainability.', tags: ['Python', 'XAI', 'ML', 'SHAP'] },
              { icon: '💹', title: 'FinSight AI', desc: 'AI-powered financial insight platform. Intelligent data parsing and analysis for financial decision-making, built with modern JavaScript and AI integration layers.', tags: ['JavaScript', 'AI Integration', 'Finance'] },
              { icon: '📊', title: 'Food Delivery Data Analysis', desc: 'Deep-dive data analysis project on food delivery patterns, customer behaviour, and platform performance metrics using advanced statistical methods and visualization.', tags: ['Python', 'Pandas', 'Data Viz', 'Jupyter'] },
              { icon: '🎓', title: 'Innomatics Internship Systems', desc: 'Collection of backend engineering assignments and projects from internship — FastAPI services, LangChain integrations, and scalable API patterns built in real-world conditions.', tags: ['FastAPI', 'LangChain', 'Python', 'AI'] },
              { icon: '⚡', title: 'Scalable API Architecture', desc: 'Cloud-native backend systems with Docker containerization, AWS deployment, and PostgreSQL optimization — production-grade infrastructure patterns for modern applications.', tags: ['FastAPI', 'Docker', 'AWS', 'PostgreSQL'] }
            ].map((proj, i) => (
              <motion.div 
                key={i} 
                whileHover={{ backgroundColor: 'var(--surface2)' }}
                className="reveal-item bg-[var(--surface)] p-7 relative overflow-hidden transition-colors"
              >
                <div className="text-2xl mb-3.5">{proj.icon}</div>
                <div className="font-sans text-[0.95rem] font-bold mb-2">{proj.title}</div>
                <p className="text-[0.78rem] text-[var(--dim)] leading-[1.65] mb-3.5">
                  {proj.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 text-[0.62rem] text-[var(--dim2)] font-mono">
                  {proj.tags.map((tag, idx) => (
                    <span key={idx}>
                      {tag}
                      {idx < proj.tags.length - 1 ? <span className="ml-1.5">·</span> : ''}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </GSAPReveal>

      </div>
    </section>
  );
}
