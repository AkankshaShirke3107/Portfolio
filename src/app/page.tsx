import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { AllProjects } from "@/components/sections/AllProjects";
import { Skills } from "@/components/sections/Skills";
import { GitHub } from "@/components/sections/GitHub";
import { Achievements } from "@/components/sections/Achievements";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <FeaturedProjects />
      <AllProjects />
      <Skills />
      <GitHub />
      <Achievements />
      <Education />
      <Contact />
    </>
  );
}
