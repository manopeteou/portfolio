import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[45rem] flex-col gap-24 px-6 sm:gap-32 sm:px-8">
      <Hero />
      <Projects />
      <Experience />
      <Footer />
    </main>
  );
}