'use client';

import GSAPReveal from '@/components/GSAPReveal';

export default function About() {
  return (
    <section id="about" className="py-[120px] relative z-[2]">
      <div className="max-w-[1160px] mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          
          {/* Left Column */}
          <GSAPReveal direction="left">
            <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">About</div>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] mb-4 font-sans">
              Engineering at the intersection of code & intelligence
            </h2>
            
            <div className="text-[0.95rem] text-[var(--dim)] leading-[1.8] space-y-4">
              <p>
                I&apos;m <strong className="text-white font-semibold">Akanksha Shirke</strong>, a Computer Engineering student at Ajeenkya DY Patil School of Engineering, Pune — passionate about building real-world intelligent systems that scale.
              </p>
              <p>
                I specialize in architecting <strong className="text-white font-semibold">full-stack applications</strong> with modern frontends, high-performance FastAPI backends, and AI-powered pipelines using LangChain and RAG architectures.
              </p>
              <p>
                From legal tech platforms that serve thousands of citizens to AI nutrition systems, I turn complex ideas into polished, production-ready products.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mt-6">
              {['Frontend Engineering', 'Backend Architecture', 'AI Integration', 'RAG Systems', 'Scalable APIs', 'System Design', 'UI/UX', 'Research'].map((tag, i) => (
                <span key={i} className="px-3 py-1.5 bg-[var(--bg3)] border border-[var(--border)] rounded-full text-[0.72rem] text-[var(--dim)] font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </GSAPReveal>

          {/* Right Column */}
          <GSAPReveal direction="right">
            <div className="glass rounded-[20px] p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--blue)] to-transparent"></div>
              
              <div className="grid grid-cols-2 gap-[1px] bg-[var(--border)] rounded-xl overflow-hidden mb-6">
                {[
                  { num: '14', label: 'GitHub Repositories' },
                  { num: '9.3', label: 'CGPA' },
                  { num: '1st', label: 'MindSpark Expo' },
                  { num: 'IEEE', label: 'Published Author' }
                ].map((stat, i) => (
                  <div key={i} className="bg-[var(--surface)] p-6">
                    <span className="block font-sans text-3xl font-extrabold tracking-[-0.04em] gradient-text">
                      {stat.num}
                    </span>
                    <div className="text-[0.75rem] text-[var(--dim)] mt-1 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
              
              <div className="p-5 bg-[var(--bg2)] rounded-xl border border-[var(--border)]">
                <div className="font-mono text-[0.72rem] text-[var(--dim2)] mb-2.5">{'// current_status.ts'}</div>
                <div className="font-mono text-[0.78rem] leading-[1.8]">
                  <span className="text-[var(--purple)]">const</span> <span className="text-[var(--blue)]">status</span> = {'{'}<br />
                  &nbsp;&nbsp;<span className="text-[var(--blue2)]">role</span>: <span className="text-[#86efac]">&quot;Full Stack Dev&quot;</span>,<br />
                  &nbsp;&nbsp;<span className="text-[var(--blue2)]">focus</span>: <span className="text-[#86efac]">&quot;AI Systems&quot;</span>,<br />
                  &nbsp;&nbsp;<span className="text-[var(--blue2)]">location</span>: <span className="text-[#86efac]">&quot;Pune, India&quot;</span>,<br />
                  &nbsp;&nbsp;<span className="text-[var(--blue2)]">open</span>: <span className="text-[#f87171]">true</span><br />
                  {'}'}
                </div>
              </div>
            </div>
          </GSAPReveal>

        </div>
      </div>
    </section>
  );
}
