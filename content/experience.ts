// Career and education entries use a discriminated union for clear typed data.
type WorkExperience = {
  type: "work";
  period: string;
  organization: string;
  role: string;
  tags: string[];
};

type EducationExperience = {
  type: "education";
  qualification: string;
  location: string;
};

export type Experience = WorkExperience | EducationExperience;

export const experience: Experience[] = [
  {
    type: "work",
    period: "2026 – Present",
    organization: "OpenClassrooms (Remote)",
    role: "Software Developer — AI Builder track",
    tags: ["ai", "react", "python"],
  },
  {
    type: "work",
    period: "Previous experience",
    organization: "Teleperformance Kékéli (Lomé) — for Orange France Pro",
    role: "Technical Customer Advisor",
    tags: ["customer-support", "diagnostics", "communication"],
  },
  {
    type: "education",
    qualification: "Baccalauréat, scientific track",
    location: "Lomé, Togo",
  },
];
