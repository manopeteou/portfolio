// Career and education entries use a discriminated union for clear typed data.
type WorkExperience = {
  kind: "work";
  period: string;
  organization: string;
  role: string;
  location?: string;
  tags: string[];
};

type EducationExperience = {
  kind: "education";
  qualification: string;
  location: string;
};

export type Experience = WorkExperience | EducationExperience;

export const experience: Experience[] = [
  {
    kind: "work",
    period: "2026 – Present",
    organization: "OpenClassrooms",
    role: "Software Developer — AI Builder track",
    location: "Remote",
    tags: ["ai", "react", "python"],
  },
  {
    kind: "work",
    period: "Previous experience",
    organization: "Teleperformance Kékéli — for Orange France Pro",
    role: "Technical Customer Advisor",
    location: "Lomé",
    tags: ["customer-support", "diagnostics", "communication"],
  },
  {
    kind: "education",
    qualification: "Baccalauréat, scientific track",
    location: "Lomé, Togo",
  },
];
