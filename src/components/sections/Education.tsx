'use client';

import GSAPReveal from '@/components/GSAPReveal';

export default function Education() {
  return (
    <section id="education" className="py-[80px] pb-[100px] bg-[var(--bg2)] relative z-[2]">
      <div className="max-w-[1160px] mx-auto px-10">
        
        <GSAPReveal>
          <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">Education</div>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] mb-4 font-sans">
            Academic Foundation
          </h2>
        </GSAPReveal>

        <div className="mt-[50px]">
          <GSAPReveal delay={0.2}>
            <div className="glass hover:border-[var(--blue)] transition-colors duration-300 rounded-2xl p-10 flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="text-center md:text-left">
                <div className="font-sans text-[1.2rem] font-extrabold mb-1.5">B.E. Computer Engineering</div>
                <div className="text-[0.9rem] text-[var(--blue)] font-semibold mb-1">Ajeenkya DY Patil School of Engineering</div>
                <div className="text-[0.8rem] text-[var(--dim)]">Pune, Maharashtra, India</div>
              </div>
              <div className="text-center md:text-right shrink-0">
                <div className="font-sans text-[2.2rem] font-extrabold gradient-text leading-none">9.3</div>
                <div className="text-[0.72rem] text-[var(--dim)] mt-1 tracking-[0.06em]">CGPA</div>
                <div className="text-[0.8rem] text-[var(--dim)] mt-2 font-mono">2023 — 2027</div>
              </div>
            </div>
          </GSAPReveal>
        </div>
        
      </div>
    </section>
  );
}
