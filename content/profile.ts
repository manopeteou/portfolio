// Central profile content shared across the portfolio.
export type Profile = {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
    x: string;
    email: string;
  };
};

export const profile = {
  name: "Manassé PETEOU",
  title: "Full-Stack Developer & AI Builder",
  subtitle: "I design, build, and ship AI-powered web applications from scratch.",
  location: "Lomé, Togo 🇹🇬",
  availability: "Open to 100% remote roles worldwide 🌍",
  links: {
    github: "https://github.com/manopeteou",
    linkedin: "https://www.linkedin.com/in/manassé-peteou-a11558373",
    x: "https://x.com/manopeteou",
    email: "mailto:manassepeteou@gmail.com", // TODO: Replace with the portfolio owner's email.
  },
} satisfies Profile;
