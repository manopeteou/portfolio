export type StackTechnology = {
  name: string;
  icon: "code" | "terminal" | "database" | "ai";
};

export const stack: StackTechnology[] = [
  { name: "Next.js", icon: "code" },
  { name: "TypeScript", icon: "code" },
  { name: "React", icon: "code" },
  { name: "Tailwind CSS", icon: "code" },
  { name: "Python", icon: "terminal" },
  { name: "PostgreSQL", icon: "database" },
  { name: "Node.js", icon: "terminal" },
  { name: "LangChain", icon: "ai" },
  { name: "OpenAI API", icon: "ai" },
];
