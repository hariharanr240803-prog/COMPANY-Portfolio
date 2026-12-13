export type DemoKind =
  | "workflow"
  | "support"
  | "documents"
  | "website"
  | "access"
  | "board";
export interface Project {
  slug: string;
  title: string;
  category: string;
  kind: "Concept demonstration" | "Internal project" | "Client project";
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  demo?: DemoKind;
  screenshot: string;
  alt: string;
  liveUrl?: string;
}

type Concept = Pick<
  Project,
  | "slug"
  | "title"
  | "category"
  | "demo"
  | "description"
  | "challenge"
  | "solution"
  | "alt"
>;
const concepts: Concept[] = [
  {
    slug: "enquiry-flow",
    title: "Enquiry routing workspace",
    category: "AI Automation",
    demo: "workflow",
    description: "Follow a new request from the website form to a draft reply.",
    challenge:
      "A shared inbox leaves staff re-reading the same message to decide who should handle it.",
    solution:
      "A local simulation captures a sample request, categorises it by its selected topic and prepares a handoff. Visitors can compare two routing paths.",
    alt: "Enquiry workflow showing the sample input and five handoff stages",
  },
  {
    slug: "support-desk",
    title: "Customer support desk",
    category: "AI Agents",
    demo: "support",
    description: "Try an assistant that answers familiar customer questions.",
    challenge:
      "Routine questions interrupt the team while unusual requests still need a person.",
    solution:
      "A sample service desk matches questions to approved answers about hours, appointments and changes. An unmatched question receives an explicit handoff suggestion.",
    alt: "Support assistant with a sample customer question and suggested prompts",
  },
  {
    slug: "workshop-site",
    title: "Workshop enquiry website",
    category: "Business Websites",
    demo: "website",
    description:
      "Explore a small training website and prepare a workshop enquiry.",
    challenge:
      "A visitor needs enough detail about a workshop to ask for a suitable session.",
    solution:
      "A responsive course introduction leads into a short local enquiry form. The visitor can inspect their request before deciding on a next step.",
    alt: "Training website preview with workshop information and booking enquiry fields",
  },
  {
    slug: "access-review",
    title: "Access policy explorer",
    category: "Security",
    demo: "access",
    description: "Compare what different roles can do with a sample record.",
    challenge:
      "Business owners need to review access rules before technical implementation.",
    solution:
      "A role selector shows the permissions attached to a sample policy. It illustrates a policy discussion in the browser without handling any protected data.",
    alt: "Sample role selector and permission matrix for viewing and exporting records",
  },
  {
    slug: "operations-board",
    title: "Operations intake board",
    category: "Custom Software",
    demo: "board",
    description: "Move a request through an internal review queue.",
    challenge:
      "Teams lose the next action when a request moves between a spreadsheet and an inbox.",
    solution:
      "A compact board keeps the record and its current stage together. Visitors can advance sample items and reset the board locally.",
    alt: "Operations dashboard with sample requests and their review stages",
  },
  {
    slug: "document-desk",
    title: "Document answer desk",
    category: "AI Agents",
    demo: "documents",
    description: "Ask a question and inspect the passage behind the answer.",
    challenge:
      "Finding a single approval rule in a handbook often means interrupting a colleague.",
    solution:
      "A small, visible policy and a fixed question matcher return a passage reference. Unknown questions stay unanswered for human review.",
    alt: "Document assistant showing a sample purchasing policy and a referenced answer",
  },
];
export const projects: Project[] = concepts.map((project) => ({
  ...project,
  kind: "Concept demonstration",
  technologies: ["React", "TypeScript", "CSS"],
  screenshot: "/projects/" + project.slug + ".webp",
  liveUrl: "/work/" + project.slug + "#demo",
}));
