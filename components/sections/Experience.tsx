import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto w-full max-w-[45rem] scroll-mt-24"
    >
      <div className="mb-10">
        <div className="mb-4 h-px w-14 bg-gold" aria-hidden="true" />
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          The path so far
        </p>
        <h2
          id="experience-title"
          className="font-heading text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Experience &amp; Education
        </h2>
      </div>
      <ExperienceTimeline />
    </section>
  );
}
