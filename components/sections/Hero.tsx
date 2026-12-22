import {
  AtSign,
  BriefcaseBusiness,
  CodeXml,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";

const quickLinks: {
  label: string;
  href: string;
  ariaLabel: string;
  icon: LucideIcon;
  external: boolean;
}[] = [
  {
    label: "GitHub",
    href: profile.links.github,
    ariaLabel: "Visit Manassé's GitHub profile",
    icon: CodeXml,
    external: true,
  },
  {
    label: "LinkedIn",
    href: profile.links.linkedin,
    ariaLabel: "Visit Manassé's LinkedIn profile",
    icon: BriefcaseBusiness,
    external: true,
  },
  {
    label: "X",
    href: profile.links.x,
    ariaLabel: "Visit Manassé's X profile",
    icon: AtSign,
    external: true,
  },
  {
    label: "Email",
    href: profile.links.email,
    ariaLabel: "Email Manassé",
    icon: Mail,
    external: false,
  },
];

export function Hero() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6 py-20 sm:px-8">
      <section
        aria-labelledby="hero-title"
        className="w-full max-w-[45rem] text-center"
      >
        <div className="mx-auto mb-8 h-px w-14 bg-gold" aria-hidden="true" />
        <h1
          id="hero-title"
          className="font-heading text-4xl font-medium tracking-tight sm:text-6xl"
        >
          {profile.name}
        </h1>
        <p className="mt-4 text-lg font-medium sm:text-xl">{profile.title}</p>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {profile.subtitle}
        </p>

        <div className="mt-6 space-y-2 text-sm text-muted-foreground sm:text-base">
          <p>{profile.location}</p>
          <p>{profile.availability}</p>
        </div>

        <nav aria-label="Contact and social links" className="mt-9">
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {quickLinks.map(({ label, href, ariaLabel, icon: Icon, external }) => (
              <li key={label}>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-gold bg-transparent hover:bg-secondary"
                >
                  <a
                    href={href}
                    aria-label={ariaLabel}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Icon aria-hidden="true" />
                    {label}
                  </a>
                </Button>
              </li>
            ))}
            <li>
              <Button asChild className="rounded-full">
                {/* TODO: Connect this link to the AI assistant when chat is implemented. */}
                <a href="#assistant">Chat with my AI ✨</a>
              </Button>
            </li>
          </ul>
        </nav>
      </section>
    </main>
  );
}
