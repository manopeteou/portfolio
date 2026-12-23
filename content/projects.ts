// Project data is kept separate from presentation components.
export type Project = {
  status: "Live" | "Building" | "Up Next" | "Planned";
  year: number;
  title: string;
  description: string;
  stack: string[];
  cover?: { src: string; alt: string };
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    status: "Live",
    year: 2026,
    title: "Tantale Corp — Corporate Web Platform",
    description:
      "Designed, built and deployed the official website of an IT consulting and digital transformation company in Lomé.",
    stack: ["Next.js", "Neon", "Resend", "Vercel"],
    links: [{ label: "Live Site", href: "https://tantalecorp.com" }],
  },
  {
    status: "Building",
    year: 2026,
    title: "Interactive AI Portfolio & Digital Twin",
    description:
      "Personal portfolio with an AI assistant that answers recruiters' questions about my background.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "LLM API"],
  },
  {
    status: "Up Next",
    year: 2027,
    title: "DocuMind AI — PDF Knowledge Assistant",
    description: "Upload PDFs and get AI answers with sources.",
    stack: ["Python", "LangChain", "React", "Supabase"],
  },
  {
    status: "Planned",
    year: 2027,
    title: "SupportFlow AI — Automated Ticket Triage",
    description:
      "Dashboard that triages support tickets and drafts replies, inspired by my customer-support experience.",
    stack: ["Node.js", "PostgreSQL", "React", "OpenAI API"],
  },
];
