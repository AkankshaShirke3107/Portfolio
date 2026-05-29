'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 flex items-center justify-between ${
        scrolled 
          ? 'py-3.5 px-10 bg-[rgba(6,6,8,0.9)] backdrop-blur-[20px] border-b border-[var(--border)]' 
          : 'py-5 px-10 bg-[linear-gradient(to_bottom,rgba(6,6,8,0.9),transparent)]'
      }`}
    >
      <a href="#" className="font-sans font-bold text-[1.1rem] tracking-[-0.02em] text-white no-underline">
        A<span className="text-[var(--blue)]">S</span>
      </a>

      <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
        <li><a href="#about" className="text-[0.8rem] font-medium tracking-[0.08em] uppercase text-[var(--dim)] hover:text-white transition-colors no-underline">About</a></li>
        <li><a href="#experience" className="text-[0.8rem] font-medium tracking-[0.08em] uppercase text-[var(--dim)] hover:text-white transition-colors no-underline">Experience</a></li>
        <li><a href="#projects" className="text-[0.8rem] font-medium tracking-[0.08em] uppercase text-[var(--dim)] hover:text-white transition-colors no-underline">Projects</a></li>
        <li><a href="#skills" className="text-[0.8rem] font-medium tracking-[0.08em] uppercase text-[var(--dim)] hover:text-white transition-colors no-underline">Skills</a></li>
        <li><a href="#achievements" className="text-[0.8rem] font-medium tracking-[0.08em] uppercase text-[var(--dim)] hover:text-white transition-colors no-underline">Achievements</a></li>
        <li>
          <motion.a 
            whileHover={{ backgroundColor: 'var(--blue)', color: '#000' }}
            href="#contact" 
            className="px-5 py-2 border border-[var(--blue)] bg-transparent text-[var(--blue)] rounded-md text-[0.78rem] font-semibold tracking-[0.06em] uppercase no-underline font-sans transition-colors block"
          >
            Contact
          </motion.a>
        </li>
      </ul>

      {/* Mobile Menu Button - Implementation could be expanded if needed */}
      <button className="md:hidden flex flex-col gap-[5px] p-2 bg-transparent border border-[var(--border)] rounded-md cursor-pointer h-9 w-9 justify-center items-center">
        <span className="block w-4 h-[1.5px] bg-[var(--dim)]"></span>
        <span className="block w-4 h-[1.5px] bg-[var(--dim)]"></span>
        <span className="block w-4 h-[1.5px] bg-[var(--dim)]"></span>
      </button>
    </nav>
  );
}
