'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Reset
      gsap.set('.hero-badge', { y: 20, opacity: 0 });
      gsap.set('.hero-title-word', { y: 40, opacity: 0 });
      gsap.set('.hero-sub', { y: 20, opacity: 0 });
      gsap.set('.hero-actions', { y: 20, opacity: 0 });
      gsap.set('.hero-social a', { y: 20, opacity: 0 });
      gsap.set('.hero-tech .tech-badge', { x: 30, opacity: 0 });
      gsap.set('.hero-scroll', { y: 20, opacity: 0 });

      tl.to('.hero-badge', { y: 0, opacity: 1, duration: 0.8 }, 0.2)
        .to(
          '.hero-title-word',
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
          0.4
        )
        .to('.hero-sub', { y: 0, opacity: 1, duration: 0.9 }, 0.6)
        .to('.hero-actions', { y: 0, opacity: 1, duration: 0.9 }, 0.8)
        .to('.hero-social a', { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, 1.0)
        .to(
          '.hero-tech .tech-badge',
          { x: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
          1.1
        )
        .to('.hero-scroll', { y: 0, opacity: 1, duration: 0.9 }, 1.4);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Subtle Background Effects (hardware accelerated) */}
      <div className="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_100%)] opacity-40 z-0"></div>
      
      {/* Reduced glow effects instead of heavy blur */}
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse,rgba(79,142,247,0.08)_0%,transparent_70%)] pointer-events-none z-0"></div>
      
      <div className="max-w-[1160px] mx-auto px-10 w-full relative z-10">
        <div className="max-w-[820px]">
          <div className="hero-badge inline-flex items-center gap-2 border border-[var(--border2)] bg-[var(--surface)] px-3.5 py-1.5 rounded-full text-[0.72rem] font-semibold tracking-widest uppercase text-[var(--blue2)] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-[blink_2s_ease_infinite]"></span>
            Available for Opportunities
          </div>
          
          <h1 className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] mb-6 font-sans">
            <div className="overflow-hidden inline-block"><span className="hero-title-word inline-block">Crafting</span></div>{' '}
            <div className="overflow-hidden inline-block"><span className="hero-title-word inline-block">Modern,</span></div><br />
            <div className="overflow-hidden inline-block"><span className="hero-title-word inline-block gradient-text">Scalable</span></div>{' '}
            <div className="overflow-hidden inline-block"><span className="hero-title-word inline-block gradient-text">&</span></div>{' '}
            <div className="overflow-hidden inline-block"><span className="hero-title-word inline-block gradient-text">Intelligent</span></div><br />
            <div className="overflow-hidden inline-block"><span className="hero-title-word inline-block">Web</span></div>{' '}
            <div className="overflow-hidden inline-block"><span className="hero-title-word inline-block">Experiences</span></div>
          </h1>
          
          <p className="hero-sub text-[1.05rem] font-normal text-[var(--dim)] leading-[1.7] max-w-[580px] mb-10">
            <strong className="text-white font-medium">Full Stack Developer</strong> specializing in React.js, Next.js, FastAPI, 
            scalable backend systems, and <strong className="text-white font-medium">AI-powered applications.</strong>
            Bridging elegant frontends with intelligent, production-grade backends.
          </p>
          
          <div className="hero-actions flex flex-wrap gap-3.5">
            <motion.a
              whileHover={{ y: -2 }}
              href="#projects"
              className="px-7 py-3 bg-[var(--blue)] text-black font-bold text-[0.85rem] rounded-lg shadow-[0_0_30px_rgba(79,142,247,0.35)] hover:shadow-[0_0_50px_rgba(79,142,247,0.5)] transition-shadow tracking-[0.02em]"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href="#contact"
              className="px-7 py-3 bg-transparent text-white font-semibold text-[0.85rem] rounded-lg border border-[var(--border2)] hover:border-[var(--blue2)] hover:text-[var(--blue2)] transition-colors"
            >
              Contact Me
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href="mailto:akankshashirke3107@gmail.com"
              className="px-7 py-3 bg-transparent text-[var(--dim)] font-medium text-[0.85rem] rounded-lg border border-[var(--border)] hover:border-[var(--border2)] hover:text-white transition-colors"
            >
              Download Resume
            </motion.a>
          </div>
          
          <div className="hero-social flex gap-4 mt-10">
            {[
              { href: 'https://github.com/AkankshaShirke3107', icon: <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>, title: 'GitHub' },
              { href: 'https://linkedin.com/in/akanksha-shirke/', icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>, title: 'LinkedIn' },
              { href: 'mailto:akankshashirke3107@gmail.com', icon: <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>, title: 'Email' }
            ].map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                title={link.title}
                className="flex items-center justify-center w-10 h-10 border border-[var(--border)] rounded-lg text-[var(--dim)] hover:border-[var(--blue)] hover:text-[var(--blue)] hover:bg-[rgba(79,142,247,0.08)] transition-all"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  {link.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="hero-tech hidden lg:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col gap-2.5 z-10">
        {['React.js', 'Next.js', 'FastAPI', 'LangChain', 'PostgreSQL', 'Docker', 'AWS'].map((tech, i) => (
          <div key={i} className="tech-badge px-4 py-2 bg-[var(--surface)] border border-[var(--border)] rounded-lg font-mono text-[0.72rem] text-[var(--dim)] hover:border-[var(--blue)] hover:text-[var(--blue2)] transition-colors cursor-default">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--blue)] mr-1.5"></span>
            {tech}
          </div>
        ))}
      </div>
      
      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--dim2)] text-[0.7rem] tracking-[0.12em] uppercase z-10">
        Scroll
        <div className="w-[1px] h-[50px] bg-gradient-to-b from-[var(--blue)] to-transparent animate-[scrollLine_2s_ease_infinite] origin-top"></div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
      `}</style>
    </section>
  );
}
