'use client';

import { motion } from 'framer-motion';
import GSAPReveal from '@/components/GSAPReveal';

export default function GithubStats() {
  return (
    <section id="github" className="py-[100px] relative z-[2]">
      <div className="max-w-[1160px] mx-auto px-10">
        
        <GSAPReveal>
          <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">Open Source</div>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] font-sans">
            GitHub Activity
          </h2>
        </GSAPReveal>

        <div className="mt-[50px]">
          <GSAPReveal delay={0.2}>
            <div className="glass rounded-[20px] p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
              
              {/* Left Column */}
              <div>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { num: '14', label: 'Repositories' },
                    { num: '4', label: 'Stars Earned' },
                    { num: '2026', label: 'Active Since' },
                    { num: 'AI', label: 'Primary Focus' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-[var(--bg2)] border border-[var(--border)] rounded-xl p-5 text-center">
                      <div className="font-sans text-[1.6rem] font-extrabold gradient-text inline-block">
                        {stat.num}
                      </div>
                      <div className="text-[0.72rem] text-[var(--dim)] mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
                
                <div className="p-5 bg-[var(--bg2)] border border-[var(--border)] rounded-xl">
                  <div className="font-mono text-[0.72rem] text-[var(--dim2)] mb-3">Top Repositories</div>
                  <div className="flex flex-col gap-2">
                    {[
                      { name: 'Smart-Traffic-Light-Control-System', extra: '★ 1', href: 'https://github.com/AkankshaShirke3107/Smart-Traffic-Light-Control-System-Using-Ultrasonic-Sensors' },
                      { name: 'Explainable-AI-Student-Performance', extra: '★ 1', href: 'https://github.com/AkankshaShirke3107/Explainable-AI-for-Student-Performance-Prediction-and-Dropout-Risk-Detection-' },
                      { name: 'FinSight-AI', extra: 'JS', href: 'https://github.com/AkankshaShirke3107/FinSight-AI' }
                    ].map((repo, i) => (
                      <motion.a 
                        key={i}
                        whileHover={{ borderColor: 'var(--blue)', color: 'var(--white)' }}
                        href={repo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex justify-between items-center p-2.5 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-[0.78rem] text-[var(--dim)] transition-colors"
                      >
                        <span className="truncate mr-2">{repo.name}</span>
                        <span className="text-[var(--blue)] text-[0.68rem] shrink-0">{repo.extra}</span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div>
                <div className="mb-6">
                  <div className="font-mono text-[0.7rem] text-[var(--dim2)] mb-4">Language Distribution</div>
                  <div className="space-y-3">
                    {[
                      { name: 'Python', pct: '48%', color: 'from-[#3572A5] to-[#5ba1d4]' },
                      { name: 'JavaScript', pct: '24%', color: 'from-[#f1e05a] to-[#e8c82a]' },
                      { name: 'TypeScript', pct: '14%', color: 'from-[#3178c6] to-[#5a9fd4]' },
                      { name: 'HTML/CSS', pct: '9%', color: 'from-[#e34c26] to-[#f06529]' },
                      { name: 'Other', pct: '5%', color: 'from-[var(--purple)] to-[var(--purple2)]' },
                    ].map((lang, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-[0.78rem] text-[var(--dim)] mb-1.5">
                          <span>{lang.name}</span>
                          <span>{lang.pct}</span>
                        </div>
                        <div className="h-1 bg-[var(--bg)] rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: lang.pct }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className={`h-full rounded-full bg-gradient-to-r ${lang.color}`}
                          ></motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-5 bg-[var(--bg2)] border border-[var(--border)] rounded-xl mt-6">
                  <div className="font-mono text-[0.7rem] text-[var(--dim2)] mb-3">GitHub Profile</div>
                  <motion.a 
                    whileHover={{ y: -2, borderColor: 'var(--blue2)', color: 'var(--blue2)' }}
                    href="https://github.com/AkankshaShirke3107"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-transparent border border-[var(--border2)] text-white rounded-lg text-[0.78rem] font-semibold transition-colors"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                    Visit AkankshaShirke3107
                  </motion.a>
                </div>
              </div>
              
            </div>
          </GSAPReveal>
        </div>
        
      </div>
    </section>
  );
}
