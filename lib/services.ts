export interface Service {
  slug: string;
  title: string;
  enquiryLabel?: string;
  cta: string;
  description: string;
  examples: string[];
  problem: string;
  scenario: string;
  benefit: string;
  steps: string[];
  technologies: string;
  faq: [string, string][];
  project: string;
}

export const services: Service[] = [
  {
    slug: "ai-automation",
    title: "AI Workflow Automation",
    cta: "Explore AI Automation",
    description:
      "Connect the tools you already use and take repetitive admin off your team's daily list.",
    examples: ["Enquiry routing", "Follow-up drafts", "Tool integrations"],
    problem:
      "An enquiry arrives in one inbox, someone copies it into a spreadsheet, and the next person has to ask who owns it.",
    scenario:
      "Capture a website enquiry once, assign it to a queue and prepare the next message. Use explicit rules for known categories and send ambiguous requests to a person.",
    benefit:
      "Your team can see the owner, next action and original request together. A missed step becomes easier to spot.",
    steps: [
      "Trace one real handoff with its owner.",
      "Agree on the routing rules and exceptions.",
      "Test duplicate, missing and unusual inputs.",
      "Hand over a monitored queue and a recovery guide.",
    ],
    technologies:
      "Forms, webhooks and supported tool APIs can connect the steps. An AI classification step is an option when free text needs interpretation.",
    faq: [
      [
        "Do we have to replace our tools?",
        "We first check the integrations and export options your current tools provide. That determines which steps we can connect.",
      ],
      [
        "What happens if a step fails?",
        "We agree on an owner for exceptions and a retry process that avoids creating duplicate records.",
      ],
    ],
    project: "enquiry-flow",
  },
  {
    slug: "ai-agents",
    title: "Custom AI Agents",
    cta: "Explore AI Agents",
    description:
      "Give customers and employees an assistant that can find an answer and recognise when someone needs to step in.",
    examples: ["Customer support", "Document Q&A", "Internal knowledge"],
    problem:
      "The same questions reach the same people because the answers are scattered across policies, guides and shared folders.",
    scenario:
      "A support assistant answers a delivery question from approved information. A document assistant helps a colleague find the relevant passage before acting.",
    benefit:
      "People can spend less time searching and still review the source behind a decision.",
    steps: [
      "Choose a question set and an owner.",
      "Identify approved sources and access boundaries.",
      "Evaluate answers against known examples.",
      "Agree on escalation and content updates.",
    ],
    technologies:
      "A language model API and permission-aware document retrieval can be evaluated after reviewing data sensitivity, cost and accuracy.",
    faq: [
      [
        "Can an assistant use our documents?",
        "Yes, subject to permission, format and data-handling requirements. Start with a small approved collection.",
      ],
      [
        "Can we review replies first?",
        "A draft-only workflow lets a person check the answer and decide whether to send it.",
      ],
    ],
    project: "support-desk",
  },
  {
    slug: "business-websites",
    title: "Business Website Development",
    enquiryLabel: "Business Website",
    cta: "Explore Website Development",
    description:
      "Help customers understand what you offer and take the next step on any screen.",
    examples: ["Company websites", "Service directories", "Landing pages"],
    problem:
      "Visitors struggle to work out which service fits or what to include when they get in touch.",
    scenario:
      "A training provider can explain its workshops, show who each one suits and collect the details needed to discuss a group booking.",
    benefit:
      "Visitors can make an informed enquiry and your team gets the context it needs to reply.",
    steps: [
      "Identify the visitor's first decision.",
      "Map pages, content and enquiry fields.",
      "Build and test the mobile journey.",
      "Hand over editing guidance and site access.",
    ],
    technologies:
      "Next.js, React, TypeScript and responsive CSS underpin this website. Hosting and content management depend on who will maintain yours.",
    faq: [
      [
        "Can you redesign our current site?",
        "We can review your content, preserve valuable URLs and plan redirects before changing the layout.",
      ],
      [
        "What do we need to supply?",
        "Bring your service descriptions, approved images, brand assets and the questions customers most often ask.",
      ],
    ],
    project: "workshop-site",
  },
  {
    slug: "secure-websites",
    title: "Secure Website Development",
    cta: "Explore Website Security",
    description:
      "Plan access, protect forms and handle customer information with care from the first release.",
    examples: ["Role-based access", "Form protection", "Authorised reviews"],
    problem:
      "A staff portal needs clear boundaries around who can read, change or export a record.",
    scenario:
      "Map what a reviewer and a manager should each see, then verify those rules on the server for every protected action.",
    benefit:
      "Staff get the access their jobs require and the business has a record of the boundaries it needs to maintain.",
    steps: [
      "Confirm written authorisation and scope.",
      "Map roles and sensitive data flows.",
      "Implement and verify defensive controls.",
      "Prioritise remaining risks and hand over maintenance tasks.",
    ],
    technologies:
      "Server-side authorisation, input validation and secure configuration are assessed against the agreed scope. The browser preview only illustrates a role policy.",
    faq: [
      [
        "Can you review an existing website?",
        "Yes, within a written scope authorised by the system owner. We agree on the areas to review and how findings will be shared.",
      ],
      [
        "What happens after a review?",
        "We explain the findings, agree priorities and scope any fixes and verification separately.",
      ],
    ],
    project: "access-review",
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    enquiryLabel: "Custom Software",
    cta: "Explore Custom Software",
    description:
      "Bring the records, decisions and tasks that run your business into one purpose-built application.",
    examples: [
      "Operations dashboards",
      "Customer portals",
      "Workflow management",
    ],
    problem:
      "When a team works across linked spreadsheets, it is hard to tell which copy is current or who should act next.",
    scenario:
      "A shared intake board lets an operator inspect a request, assign a next action and move it into review without rewriting the details.",
    benefit:
      "The team can follow the life of a request from one place and keep each handoff attached to the original record.",
    steps: [
      "Observe the process with its users.",
      "Agree on records, roles and a first release.",
      "Build the core journey and test handoffs.",
      "Roll out with documentation and agreed support.",
    ],
    technologies:
      "React and TypeScript suit interactive dashboards. Database, hosting and integration choices follow the application's access and reporting needs.",
    faq: [
      [
        "Can we start with one department?",
        "Yes. A first release can cover one team's workflow and expand after users have tried it.",
      ],
      [
        "Can it work with an existing database?",
        "We review its structure, ownership and access rules before proposing a connection or migration.",
      ],
    ],
    project: "operations-board",
  },
];
