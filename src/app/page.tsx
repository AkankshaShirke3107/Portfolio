import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Achievements from '@/components/sections/Achievements';
import Education from '@/components/sections/Education';
import GithubStats from '@/components/sections/GithubStats';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative bg-[var(--bg)] text-[var(--white)] overflow-hidden">
      {/* Scroll Progress Indicator */}
      <div 
        id="progress-bar" 
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[var(--blue)] to-[var(--purple)] z-[1000] transition-[width] duration-75 ease-linear w-0" 
      />

      <Hero />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <About />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <Experience />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <Projects />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <Skills />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <GithubStats />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <Achievements />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <Education />
      
      <div className="h-[1px] bg-gradient-to-r from-transparent via-[var(--border2)] to-transparent m-0"></div>
      <Contact />
      
      <Footer />
    </main>
  );
}
