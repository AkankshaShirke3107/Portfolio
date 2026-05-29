'use client';

import { motion } from 'framer-motion';
import GSAPReveal from '@/components/GSAPReveal';

export default function Contact() {
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;

    if (!name || !email || !message) {
      alert('Please fill in all required fields.');
      return;
    }

    const mailto = `mailto:akankshashirke3107@gmail.com?subject=${encodeURIComponent(
      subject || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
  };

  return (
    <section id="contact" className="py-[120px] relative z-[2] overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(ellipse,rgba(79,142,247,0.06)_0%,transparent_60%)] pointer-events-none z-0"></div>

      <div className="max-w-[1160px] mx-auto px-10 relative z-10">
        
        <GSAPReveal>
          <div className="text-[0.68rem] font-bold tracking-[0.16em] uppercase text-[var(--blue)] mb-3">Let&apos;s Connect</div>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-extrabold tracking-[-0.025em] leading-[1.15] mb-4 font-sans">
            Get in touch
          </h2>
          <p className="text-[0.95rem] text-[var(--dim)] max-w-[560px] leading-[1.7]">
            Open to full-time roles, internships, and exciting collaborations. Let&apos;s build something remarkable.
          </p>
        </GSAPReveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-[60px] items-start mt-[60px]">
          
          <GSAPReveal direction="left">
            <div className="text-[0.88rem] text-[var(--dim)] leading-[1.7] mb-8">
              I&apos;m always open to discussing new opportunities in full stack development, AI engineering, and innovative product work. Based in Pune, open to remote or relocation.
            </div>
            
            <div className="flex flex-col gap-4">
              <motion.a 
                whileHover={{ borderColor: 'var(--blue)', color: 'var(--white)' }}
                href="mailto:akankshashirke3107@gmail.com" 
                className="flex items-center gap-3.5 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl no-underline text-[var(--dim)] transition-colors text-[0.85rem]"
              >
                <div className="w-9 h-9 bg-[rgba(79,142,247,0.1)] rounded-lg flex items-center justify-center shrink-0 text-base">
                  ✉
                </div>
                <span>akankshashirke3107@gmail.com</span>
              </motion.a>
              
              <motion.a 
                whileHover={{ borderColor: 'var(--blue)', color: 'var(--white)' }}
                href="https://linkedin.com/in/akanksha-shirke/" target="_blank" rel="noopener noreferrer" 
                className="flex items-center gap-3.5 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl no-underline text-[var(--dim)] transition-colors text-[0.85rem]"
              >
                <div className="w-9 h-9 bg-[rgba(79,142,247,0.1)] rounded-lg flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </div>
                <span>linkedin.com/in/akanksha-shirke</span>
              </motion.a>
              
              <motion.a 
                whileHover={{ borderColor: 'var(--blue)', color: 'var(--white)' }}
                href="https://github.com/AkankshaShirke3107" target="_blank" rel="noopener noreferrer" 
                className="flex items-center gap-3.5 p-4 bg-[var(--surface)] border border-[var(--border)] rounded-xl no-underline text-[var(--dim)] transition-colors text-[0.85rem]"
              >
                <div className="w-9 h-9 bg-[rgba(79,142,247,0.1)] rounded-lg flex items-center justify-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </div>
                <span>github.com/AkankshaShirke3107</span>
              </motion.a>
            </div>
          </GSAPReveal>

          <GSAPReveal direction="right">
            <form onSubmit={handleFormSubmit} className="bg-[var(--surface)] border border-[var(--border)] rounded-[20px] p-9">
              <div className="mb-4.5">
                <label className="block text-[0.75rem] font-semibold text-[var(--dim)] tracking-[0.08em] uppercase mb-2">Name</label>
                <input required type="text" name="name" className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-white font-sans text-[0.88rem] focus:border-[var(--blue)] focus:ring-[3px] focus:ring-[rgba(79,142,247,0.1)] outline-none transition-all placeholder:text-[var(--dim2)]" placeholder="Your name" />
              </div>
              <div className="mb-4.5 mt-4">
                <label className="block text-[0.75rem] font-semibold text-[var(--dim)] tracking-[0.08em] uppercase mb-2">Email</label>
                <input required type="email" name="email" className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-white font-sans text-[0.88rem] focus:border-[var(--blue)] focus:ring-[3px] focus:ring-[rgba(79,142,247,0.1)] outline-none transition-all placeholder:text-[var(--dim2)]" placeholder="your@email.com" />
              </div>
              <div className="mb-4.5 mt-4">
                <label className="block text-[0.75rem] font-semibold text-[var(--dim)] tracking-[0.08em] uppercase mb-2">Subject</label>
                <input type="text" name="subject" className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-white font-sans text-[0.88rem] focus:border-[var(--blue)] focus:ring-[3px] focus:ring-[rgba(79,142,247,0.1)] outline-none transition-all placeholder:text-[var(--dim2)]" placeholder="Job opportunity / Collaboration" />
              </div>
              <div className="mb-4.5 mt-4">
                <label className="block text-[0.75rem] font-semibold text-[var(--dim)] tracking-[0.08em] uppercase mb-2">Message</label>
                <textarea required name="message" className="w-full px-4 py-3 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-white font-sans text-[0.88rem] focus:border-[var(--blue)] focus:ring-[3px] focus:ring-[rgba(79,142,247,0.1)] outline-none transition-all placeholder:text-[var(--dim2)] resize-y min-h-[100px]" placeholder="Tell me about the opportunity..."></textarea>
              </div>
              <motion.button 
                whileHover={{ y: -2, boxShadow: '0 0 50px rgba(79,142,247,0.5)' }}
                whileTap={{ y: 0 }}
                type="submit" 
                className="w-full p-3.5 bg-[var(--blue)] text-black font-bold text-[0.88rem] border-none rounded-lg cursor-pointer font-sans transition-all shadow-[0_0_30px_rgba(79,142,247,0.3)] mt-6"
              >
                Send Message →
              </motion.button>
            </form>
          </GSAPReveal>

        </div>
      </div>
    </section>
  );
}
