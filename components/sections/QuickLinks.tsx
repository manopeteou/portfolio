import { BriefcaseBusiness, CodeXml, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { XIcon } from "@/components/icons/XIcon";

const quickLinks = [
  {
    label: "GitHub",
    href: profile.links.github,
    ariaLabel: "Visit Manassé's GitHub profile",
    icon: <CodeXml aria-hidden="true" />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: profile.links.linkedin,
    ariaLabel: "Visit Manassé's LinkedIn profile",
    icon: <BriefcaseBusiness aria-hidden="true" />,
    external: true,
  },
  {
    label: "X",
    href: profile.links.x,
    ariaLabel: "Visit Manassé's X profile",
    icon: <XIcon />,
    external: true,
  },
  {
    label: "Email",
    href: profile.links.email,
    ariaLabel: "Email Manassé",
    icon: <Mail aria-hidden="true" />,
    external: false,
  },
];

export function QuickLinks() {
  return (
    <nav aria-label="Contact and social links">
      <ul className="flex flex-wrap items-center justify-center gap-3">
        {quickLinks.map(({ label, href, ariaLabel, icon, external }) => (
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
                {icon}
                {label}
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
