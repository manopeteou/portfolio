import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { StackMarquee } from "@/components/sections/StackMarquee";

export default function Home() {
  return (
    <main
      id="top"
      className="mx-auto flex w-full max-w-[70rem] flex-col gap-24 px-5 pb-12 pt-8 sm:gap-32 sm:px-8 lg:px-12"
    >
      <Hero />
      <StackMarquee />
      <Projects />
      <Experience />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}