export function industryAnchor(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export interface Industry {
  name: string;
  application: string;
  example: string;
  service: string;
}
export const industries: Industry[] = [
  {
    name: "Retail & E-commerce",
    application: "Product enquiries and order support",
    example:
      "Route a product question to the right department and draft a reply from approved delivery information.",
    service: "ai-agents",
  },
  {
    name: "Healthcare & Wellness",
    application: "Appointment enquiries and service information",
    example:
      "Collect the minimum details for a callback and keep sensitive health information outside a general enquiry form.",
    service: "secure-websites",
  },
  {
    name: "Education & Training",
    application: "Course discovery and document assistants",
    example:
      "Help prospective learners compare courses and find answers in an approved admissions guide.",
    service: "business-websites",
  },
  {
    name: "Professional Services",
    application: "Lead intake and client handoffs",
    example:
      "Collect a project outline, assign a reviewer and prepare a follow-up with the missing details.",
    service: "ai-automation",
  },
  {
    name: "Hospitality",
    application: "Guest questions and group bookings",
    example:
      "Answer routine facility questions and pass date-specific availability requests to the booking team.",
    service: "ai-agents",
  },
  {
    name: "Real Estate",
    application: "Viewing requests and agent dashboards",
    example:
      "Keep the property reference, preferred viewing time and assigned agent together in one record.",
    service: "custom-software",
  },
  {
    name: "Startups & Entrepreneurs",
    application: "Launch websites and first product releases",
    example:
      "Test one customer journey with a focused landing page and a small working application.",
    service: "custom-software",
  },
  {
    name: "Local Service Businesses",
    application: "Service pages and quote requests",
    example:
      "Collect the service type and area up front so the right person can prepare an estimate.",
    service: "business-websites",
  },
];

export type FAQ = [question: string, answer: string];
export const faqs: FAQ[] = [
  [
    "How much does a business website cost?",
    "Price depends on the content, design, integrations and ongoing editing needs. Share the pages and customer actions you have in mind so we can scope an estimate.",
  ],
  [
    "How long does website development take?",
    "We agree on a schedule once the page list, content readiness, integrations and review process are clear. You can include a target date in your brief.",
  ],
  [
    "Can you build custom AI assistants?",
    "Yes. We start with a specific task, approved information and a plan for reviewing uncertain answers.",
  ],
  [
    "Can you automate our existing business processes?",
    "We map one repeatable process and check the APIs, permissions and exceptions in your current tools before proposing a workflow.",
  ],
  [
    "Can you integrate AI into an existing website?",
    "We can assess your site's architecture and privacy needs, then scope an assistant, search experience or draft-generation feature.",
  ],
  [
    "Do you develop custom software?",
    "Yes. Internal dashboards, portals and workflow applications can be scoped around the records and decisions your team handles.",
  ],
  [
    "Do you provide website maintenance?",
    "Maintenance tasks, update frequency and responsibilities can be included in an agreed support arrangement.",
  ],
  [
    "How do you approach website security?",
    "We consider appropriate access controls, data collection, input validation and configuration during development. Defensive assessments require authorisation from the system owner.",
  ],
  [
    "Will we own the source code?",
    "Ownership, licensing and repository access are agreed in writing before development. Third-party components retain their own licences.",
  ],
  [
    "Do you provide support after project delivery?",
    "We plan handover before launch and agree the channels, coverage and duration of any ongoing support in the project scope.",
  ],
];

export const processSteps = [
  [
    "Discover",
    "Walk us through the work, the people involved and the part that slows them down.",
  ],
  [
    "Plan",
    "Agree on the features, budget, technology and a realistic sequence of releases.",
  ],
  [
    "Develop",
    "Try working previews as we design, build, connect and test the solution.",
  ],
  [
    "Launch & Support",
    "Go live with access, handover notes and the post-launch support agreed in scope.",
  ],
];
export const principles = [
  [
    "A scope you can check",
    "We write down what the first release should do, who it serves and how you'll know it works.",
  ],
  [
    "AI with a clear job",
    "We identify the task, approved inputs and the point at which a person reviews an answer.",
  ],
  [
    "Usable on everyday devices",
    "Responsive layouts, keyboard access and clear form feedback help people finish the task.",
  ],
  [
    "A considered handover",
    "Documented access rules, readable code and update instructions give your team a maintainable starting point.",
  ],
];
export interface Testimonial {
  name: string;
  company: string;
  position: string;
  quote: string;
  image?: string;
}
export const testimonials: Testimonial[] = [];
