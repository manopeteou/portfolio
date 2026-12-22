import { experience, type Experience } from "@/content/experience";

const groups: { kind: Experience["kind"]; title: string }[] = [
  { kind: "work", title: "Experience" },
  { kind: "education", title: "Education" },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2
        id="experience-title"
        className="mb-8 font-heading text-3xl font-medium tracking-tight sm:text-4xl"
      >
        Experience &amp; Education
      </h2>

      <div className="space-y-8">
        {groups.map(({ kind, title }) => {
          const entries = experience.filter((entry) => entry.kind === kind);

          return (
            <section key={kind} aria-labelledby={`${kind}-title`}>
              <h3
                id={`${kind}-title`}
                className="mb-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {title}
              </h3>
              <ul className="ml-1 space-y-6 border-l border-gold pl-6">
                {entries.map((entry) => (
                  <li
                    key={
                      entry.kind === "work"
                        ? `${entry.period}-${entry.organization}`
                        : entry.qualification
                    }
                    className="relative"
                  >
                    <span
                      className="absolute -left-[1.9rem] top-1.5 size-2.5 rounded-full bg-gold ring-4 ring-background"
                      aria-hidden="true"
                    />
                    <article>
                      {entry.kind === "work" ? (
                        <>
                          <p className="text-sm text-muted-foreground">
                            {entry.period}
                          </p>
                          <h4 className="mt-1 font-semibold">
                            {entry.organization}
                          </h4>
                          <p className="mt-1">{entry.role}</p>
                          {entry.location ? (
                            <p className="mt-1 text-sm text-muted-foreground">
                              {entry.location}
                            </p>
                          ) : null}
                        </>
                      ) : (
                        <>
                          <h4 className="font-semibold">{entry.qualification}</h4>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {entry.location}
                          </p>
                        </>
                      )}

                      {"tags" in entry && entry.tags.length > 0 ? (
                        <ul aria-label="Skills and topics" className="mt-3 flex flex-wrap gap-2">
                          {entry.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                            >
                              #{tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
