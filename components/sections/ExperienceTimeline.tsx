"use client";

import { motion, useInView, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { experience, type Experience } from "@/content/experience";

const groups: { kind: Experience["kind"]; title: string }[] = [
  { kind: "work", title: "Experience" },
  { kind: "education", title: "Education" },
];

function TimelineEntry({
  entry,
  index,
}: {
  entry: Experience;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.18 });
  const reduceMotion = useReducedMotion();
  const side = index % 2 === 0 ? "left" : "right";

  return (
    <li
      ref={ref}
      data-visible={isInView}
      className="timeline-item relative grid md:grid-cols-2 md:gap-10"
    >
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : undefined}
        transition={{ duration: reduceMotion ? 0 : 0.3, delay: reduceMotion ? 0 : 0.08 }}
        className="timeline-dot absolute left-[0.43rem] top-2 z-10 size-2.5 rounded-full bg-gold ring-4 ring-background md:left-[calc(50%-0.3rem)]"
      />
      <article
        data-side={side}
        className={`timeline-content rounded-2xl border border-transparent py-2 pl-8 transition-colors hover:border-border hover:bg-card md:px-6 md:py-5 ${
          side === "left"
            ? "md:col-start-1 md:text-right"
            : "md:col-start-2"
        }`}
      >
        {entry.kind === "work" ? (
          <>
            <p className="text-sm text-muted-foreground">{entry.period}</p>
            <h4 className="mt-1 font-semibold">{entry.organization}</h4>
            <p className="mt-1">{entry.role}</p>
            {entry.location ? (
              <p className="mt-1 text-sm text-muted-foreground">{entry.location}</p>
            ) : null}
          </>
        ) : (
          <>
            <p className="text-sm text-muted-foreground">Education</p>
            <h4 className="mt-1 font-semibold">{entry.qualification}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{entry.location}</p>
          </>
        )}

        {"tags" in entry && entry.tags.length > 0 ? (
          <ul
            aria-label="Skills and topics"
            className={`mt-3 flex flex-wrap gap-2 ${
              side === "left" ? "md:justify-end" : ""
            }`}
          >
            {entry.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border bg-muted px-2.5 py-1 text-xs text-muted-foreground transition-transform hover:-translate-y-0.5"
              >
                #{tag}
              </li>
            ))}
          </ul>
        ) : null}
      </article>
    </li>
  );
}

export function ExperienceTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  return (
    <div ref={timelineRef} className="relative">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-0 h-full w-5 md:hidden"
      >
        <motion.path
          d="M50 0V1000"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2"
          className="timeline-svg-line"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 1000"
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-1/2 hidden h-full w-6 -translate-x-1/2 md:block"
      >
        <motion.path
          d="M50 0V1000"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2"
          className="timeline-svg-line"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>

      <div className="space-y-10">
        {groups.map(({ kind, title }) => {
          const entries = experience.filter((entry) => entry.kind === kind);
          return (
            <section key={kind} aria-labelledby={`${kind}-group-title`}>
              <h3
                id={`${kind}-group-title`}
                className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground"
              >
                {title}
              </h3>
              <ol className="space-y-5">
                {entries.map((entry, index) => (
                  <TimelineEntry
                    key={
                      entry.kind === "work"
                        ? `${entry.period}-${entry.organization}`
                        : entry.qualification
                    }
                    entry={entry}
                    index={index}
                  />
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
