export interface TechnologyGroup {
  category: string;
  status: "Core technology" | "Available integration" | "Selected per project";
  tools: string[];
  context: string;
}
export const technologies: TechnologyGroup[] = [
  {
    category: "Frontend development",
    status: "Core technology",
    tools: ["Next.js", "React", "TypeScript", "HTML", "CSS"],
    context: "The stack behind this site and its interactive previews.",
  },
  {
    category: "Business integrations",
    status: "Available integration",
    tools: ["Email", "WhatsApp"],
    context: "Verified contact settings enable visitor-initiated handoffs.",
  },
  {
    category: "Backend development",
    status: "Selected per project",
    tools: ["Node.js", "REST APIs"],
    context: "Evaluated around the systems you need to connect.",
  },
  {
    category: "AI & automation",
    status: "Selected per project",
    tools: ["Language model APIs", "Document retrieval", "Webhooks"],
    context: "Chosen after checking data permissions and the review process.",
  },
  {
    category: "Database & infrastructure",
    status: "Selected per project",
    tools: ["PostgreSQL", "Cloud hosting"],
    context:
      "Storage and deployment depend on access, traffic and maintenance needs.",
  },
  {
    category: "Security & development",
    status: "Selected per project",
    tools: ["Authorisation", "Input validation", "Secure configuration"],
    context:
      "Controls follow the sensitivity of your data and the roles using it.",
  },
];
