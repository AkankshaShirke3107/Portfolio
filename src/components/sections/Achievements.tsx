'use client';

import { motion } from 'framer-motion';
import GSAPReveal from '@/components/GSAPReveal';

export default function Achievements() {
  const achievements = [
    {
      icon: '🏆',
      title: '1st Place — MindSpark Project Expo',
      sub: 'Secured first place at MindSpark, the flagship technical competition, for exceptional project innovation and engineering excellence.',
      year: 'COMPETITION WINNER',
    },
    {
      icon: '📄',
      title: 'IEEE AIC 2025 — Research Publication',
      sub: 'Published research paper on Smart Traffic Light Control System Using Ultrasonic Sensors at the prestigious IEEE AIC 2025 conference.',
      year: 'RESEARCH · 2025',
    },
    {
      icon: '🎓',
      title: 'NPTEL — Python for Data Science',
      sub: 'Completed NPTEL certification from IIT Madras in Python for Data Science, demonstrating excellence in data-driven programming fundamentals.',
      year: 'IIT MADRAS · NPTEL',
    },
    {
      icon: '🤖',
      title: 'NPTEL — NLP & Computer Vision',
      sub: 'Completed NPTEL certification from IIT Guwahati in Natural Language Processing and Computer Vision, covering core AI/ML methodologies.',
      year: 'IIT GUWAHATI · NPTEL',
    }
  ];

  return (
    <section id="achievements" className="py-[120px] relative z-[2]">
      <div className="max-w-[1160px] mx-auto px-10">
        
        <GSAPReveal>
          <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">Recognition</div>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] mb-4 font-sans">
            Achievements
          </h2>
          <p className="text-[0.95rem] text-[var(--dim)] max-w-[560px] leading-[1.7]">
            Research publications, competition victories, and certifications from premier institutions.
          </p>
        </GSAPReveal>

        <GSAPReveal stagger className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-[60px]">
          {achievements.map((ach, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -3, borderColor: 'var(--purple2)' }}
              className="reveal-item bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-7 relative overflow-hidden transition-colors"
            >
              <div className="absolute top-0 right-0 w-[120px] h-[120px] rounded-full bg-[var(--glow2)] translate-x-[40px] -translate-y-[40px]"></div>
              <div className="text-3xl mb-3.5 relative z-10">{ach.icon}</div>
              <div className="font-sans text-[0.95rem] font-bold mb-1.5 relative z-10">{ach.title}</div>
              <p className="text-[0.78rem] text-[var(--dim)] leading-[1.6] relative z-10">{ach.sub}</p>
              <span className="block font-mono text-[0.65rem] text-[var(--purple2)] tracking-[0.1em] mt-3 relative z-10">
                {ach.year}
              </span>
            </motion.div>
          ))}
        </GSAPReveal>

      </div>
    </section>
  );
}
