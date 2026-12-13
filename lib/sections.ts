export const sectionInfo = {
  services: {
    title: "Technology solutions for real business challenges.",
    label: "Our services",
    description:
      "Explore five ways to simplify daily work, reach customers and build software around your business.",
  },
  insights: {
    title: "Practical guides for business technology.",
    label: "Insights",
    description:
      "Field guides to choosing a workflow, planning a website and making practical decisions about AI and custom software.",
  },
  industries: {
    title: "Technology for businesses across industries.",
    label: "Industries",
    description:
      "Explore potential applications in your sector. These examples are starting points for a project discussion.",
  },
  about: {
    title: "Software with a business purpose.",
    label: "About the company",
    description:
      "We help small businesses and growing companies turn everyday challenges into useful software.",
  },
  contact: {
    title: "Have an idea? Let's build something useful.",
    label: "Start a project",
    description:
      "Tell us about your business and what you want to achieve. Prepare a brief you can keep and share.",
  },
};
export type Section = keyof typeof sectionInfo;
export const sectionNames = Object.keys(sectionInfo) as Section[];
export function isSectionName(value: string): value is Section {
  return Object.hasOwn(sectionInfo, value);
}
