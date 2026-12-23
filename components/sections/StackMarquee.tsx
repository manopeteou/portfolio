import { Bot, CodeXml, Database, Terminal, type LucideIcon } from "lucide-react";
import { stack, type StackTechnology } from "@/content/stack";

const icons: Record<StackTechnology["icon"], LucideIcon> = {
  code: CodeXml,
  terminal: Terminal,
  database: Database,
  ai: Bot,
};

function StackItems({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      aria-label={duplicate ? undefined : "Technology stack"}
      className="flex shrink-0 items-center gap-8 px-4 sm:gap-12"
    >
      {stack.map(({ name, icon }) => {
        const Icon = icons[icon];
        return (
          <li key={name} className="flex shrink-0 items-center gap-2.5">
            <Icon aria-hidden="true" className="size-4 text-gold" />
            <span className="whitespace-nowrap text-sm font-medium text-muted-foreground">
              {name}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function StackMarquee() {
  return (
    <section
      aria-labelledby="stack-title"
      className="stack-marquee-mask overflow-hidden border-y border-border py-5"
    >
      <h2 id="stack-title" className="sr-only">
        Stack
      </h2>
      <div className="stack-marquee-track flex w-max items-center">
        <StackItems />
        <StackItems duplicate />
      </div>
    </section>
  );
}
