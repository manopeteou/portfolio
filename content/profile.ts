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
    // TODO: Replace with a short introduction about your background.
    "TODO: Add a short paragraph about your background and what you build.",
    // TODO: Replace with a short description of how you approach your work.
    "TODO: Add a short paragraph about your approach to design and engineering.",
  ],
  links: {
    github: "https://github.com/manopeteou",
    linkedin: "https://www.linkedin.com/in/manassé-peteou-a11558373",
    x: "https://x.com/manopeteou",
    email: "mailto:manassepeteou@gmail.com", // TODO: Replace with the portfolio owner's email.
  },
};
