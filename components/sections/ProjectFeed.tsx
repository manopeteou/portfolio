"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import type { Project } from "@/content/projects";
import { motionDurations, motionEasing } from "@/lib/motion";

const statuses: Array<"All" | Project["status"]> = [
  "All",
  "Live",
  "Building",
  "Up Next",
  "Planned",
];
const tags = Array.from(new Set(projects.flatMap((project) => project.stack))).sort();

function FilterChip({
  label,
  active,
  layoutId,
  onClick,
}: {
  label: string;
  active: boolean;
  layoutId: string;
  onClick: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="relative isolate whitespace-nowrap rounded-full px-3.5 py-2 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-gold"
    >
      {active ? (
        <motion.span
          layoutId={layoutId}
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-full bg-primary"
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
        />
      ) : null}
      <span className={active ? "font-medium text-primary-foreground" : "text-muted-foreground hover:text-foreground"}>
        {label}
      </span>
    </button>
  );
}

export function ProjectFeed() {
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const visibleProjects = projects.filter(
    (project) =>
      (status === "All" || project.status === status) &&
      (!selectedTag || project.stack.includes(selectedTag)),
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter projects by status">
        {statuses.map((item) => (
          <FilterChip
            key={item}
            label={item}
            active={status === item}
            layoutId="project-status-filter"
            onClick={() => setStatus(item)}
          />
        ))}
      </div>

      <div
        className="mb-8 flex flex-wrap gap-1.5"
        role="group"
        aria-label="Filter projects by technology"
      >
        <FilterChip
          label="All stacks"
          active={selectedTag === null}
          layoutId="project-stack-filter"
          onClick={() => setSelectedTag(null)}
        />
        {tags.map((tag) => (
          <FilterChip
            key={tag}
            label={tag}
            active={selectedTag === tag}
            layoutId="project-stack-filter"
            onClick={() => setSelectedTag(tag)}
          />
        ))}
      </div>

      <motion.ul
        layout
        aria-label="Projects"
        className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:gap-6"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project, index) => (
            <motion.li
              key={project.title}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
              transition={{
                duration: reduceMotion ? 0 : motionDurations.standard,
                delay: reduceMotion ? 0 : index * 0.045,
                ease: motionEasing.standard,
                layout: { duration: reduceMotion ? 0 : motionDurations.standard },
              }}
              className={project.status === "Live" ? "lg:col-span-2" : ""}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {visibleProjects.length === 0 ? (
        <p role="status" className="rounded-2xl border border-border p-8 text-center text-muted-foreground">
          No projects match these filters.
        </p>
      ) : null}
    </div>
  );
}
