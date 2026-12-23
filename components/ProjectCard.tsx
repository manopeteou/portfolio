"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/Photo";
import type { Project } from "@/content/projects";

const statusStyles: Record<Project["status"], string> = {
  Live: "bg-primary text-primary-foreground",
  Building: "border border-gold text-foreground",
  "Up Next": "bg-muted text-muted-foreground",
  Planned: "bg-muted text-muted-foreground",
};

export function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          "--spotlight-x",
          `${event.clientX - bounds.left}px`,
        );
        event.currentTarget.style.setProperty(
          "--spotlight-y",
          `${event.clientY - bounds.top}px`,
        );
      }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="project-spotlight group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm"
    >
      <Photo
        image={project.cover}
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 75vw"
        className="aspect-[16/10] w-full rounded-none border-0"
        imageClassName="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
      />

      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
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

        <div className="mt-4 flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl font-medium leading-snug sm:text-2xl">
            {project.title}
          </h3>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 -translate-x-1 translate-y-1 text-gold opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
          />
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>

        <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground"
            >
              {technology}
            </li>
          ))}
        </ul>

        {project.links?.length ? (
          <ul aria-label="Project links" className="mt-auto flex flex-wrap gap-2 pt-6">
            {project.links.map(({ label, href }) => (
              <li key={href}>
                <Button asChild variant="outline" size="sm" className="border-gold">
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                    <ArrowUpRight aria-hidden="true" className="ml-1 size-3.5" />
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </motion.article>
  );
}
