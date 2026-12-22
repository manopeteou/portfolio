import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="mb-8">
        <div className="mb-4 h-px w-12 bg-gold" aria-hidden="true" />
        <h2
          id="projects-title"
          className="font-heading text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Shipped &amp; Building
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
