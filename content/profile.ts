// Central profile content shared across the portfolio.
export type Profile = {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  availability: string;
  about: string[];
  heroImage?: { src: string; alt: string };
  aboutImage?: { src: string; alt: string };
  links: {
    github: string;
    linkedin: string;
    x: string;
    email: string;
  };
};

export const profile: Profile = {
  name: "Manassé PETEOU",
  title: "Full-Stack Developer & AI Builder",
  subtitle: "I design, build, and ship AI-powered web applications from scratch.",
  location: "Lomé, Togo",
  availability: "Open to 100% remote roles worldwide 🌍",
    about: [
    "I'm Manassé PETEOU, a Full-Stack Developer & AI Builder based in Lomé, Togo. With a foundation in technical customer support at Orange Pro and hands-on training in AI-powered development, I build practical web applications, RAG document assistants, and automated workflows using React, Next.js, Node.js, and Python.",
    "I focus on shipping clean, functional products rather than overcomplicating specs. My background in customer diagnostics taught me to start from real user problems, iterate fast in public, and deliver reliable, responsive interfaces—from corporate web platforms like Tantale Corp to intelligent AI agents.",
  ],
  links: {
    github: "https://github.com/manopeteou",
    linkedin: "https://www.linkedin.com/in/manassé-peteou-a11558373",
    x: "https://x.com/manopeteou",
    email: "manassepeteou@gmail.com", // TODO: Replace with the portfolio owner's email.
  },
};
