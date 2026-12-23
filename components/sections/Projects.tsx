import { ProjectFeed } from "@/components/sections/ProjectFeed";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <div className="mb-8">
        <div className="mb-4 h-px w-14 bg-gold" aria-hidden="true" />
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Selected work
        </p>
        <h2
          id="projects-title"
          className="font-heading text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Shipped &amp; Building
        </h2>
      </div>
      <ProjectFeed />
    </section>
  );
}
