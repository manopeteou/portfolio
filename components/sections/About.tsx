import { AboutContent } from "@/components/sections/AboutContent";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
      <div className="mb-8">
        <div className="mb-4 h-px w-14 bg-gold" aria-hidden="true" />
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          A little context
        </p>
        <h2
          id="about-title"
          className="font-heading text-3xl font-medium tracking-tight sm:text-4xl"
        >
          About
        </h2>
      </div>
      <AboutContent />
    </section>
  );
}
