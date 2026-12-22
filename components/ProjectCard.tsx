import { Button } from "@/components/ui/button";
import type { Project } from "@/content/projects";

const statusStyles: Record<Project["status"], string> = {
  Live: "bg-primary text-primary-foreground",
  Building: "border border-gold text-foreground",
  "Up Next": "bg-muted text-muted-foreground",
  Planned: "bg-muted text-muted-foreground",
};

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col border border-border bg-white p-5 transition-colors duration-150 hover:border-gold sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[project.status]}`}
        >
          {project.status}
        </span>
        <time dateTime={String(project.year)} className="text-sm text-muted-foreground">
          {project.year}
        </time>
      </div>

      <h3 className="mt-5 font-heading text-xl font-medium leading-snug">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {project.description}
      </p>

      <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((technology) => (
          <li
            key={technology}
            className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
          >
            {technology}
          </li>
        ))}
      </ul>

      {project.links && project.links.length > 0 ? (
        <ul aria-label="Project links" className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.links.map(({ label, href }) => (
            <li key={href}>
              <Button asChild variant="outline" size="sm" className="border-gold">
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
