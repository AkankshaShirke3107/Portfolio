'use client';

export default function Footer() {
  return (
    <footer className="py-10 px-10 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center text-[0.75rem] text-[var(--dim2)] gap-4 md:gap-0">
      <div className="font-sans font-bold text-[0.9rem] text-white">
        A<span className="text-[var(--blue)]">S</span>
      </div>
      <div className="text-center">Crafted with precision · Akanksha Shirke · 2026</div>
      <div className="flex gap-3">
        <a href="https://github.com/AkankshaShirke3107" target="_blank" rel="noopener noreferrer" className="text-[var(--dim2)] no-underline hover:text-white transition-colors duration-200">GitHub</a>
        <a href="https://linkedin.com/in/akanksha-shirke/" target="_blank" rel="noopener noreferrer" className="text-[var(--dim2)] no-underline hover:text-white transition-colors duration-200">LinkedIn</a>
        <a href="mailto:akankshashirke3107@gmail.com" className="text-[var(--dim2)] no-underline hover:text-white transition-colors duration-200">Email</a>
      </div>
    </footer>
  );
}
