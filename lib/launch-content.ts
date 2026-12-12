export const sections = {
  services: {
    title: "Website development and automation services",
    description:
      "Plan a business website, connect an enquiry form to your CRM, or discuss AI workflow automation and a scoped website or app security review.",
    pages: [
      {
        slug: "business-website-development",
        title: "Small business website development",
        description:
          "Build a responsive business website, online product catalogue, or quote request page around what your customers need to do.",
        sections: [
          [
            "Choose the right kind of site",
            "A service business may need pages that explain what it does and collect enough detail for a quote. A software business may need integration pages explaining supported tools and setup requirements.",
          ],
          [
            "Two examples from our portfolio",
            "In the Patchdesk concept, support staff review a bug report and route it to engineering. In the Hearth Home Care concept, a homeowner starts a quote request with the repair type and ZIP code. Each design starts with the details the business needs for its next conversation.",
          ],
          [
            "What we can deliver",
            "We agree on the pages and content, build a responsive site, and share a working preview for review. The handover covers the agreed access and instructions for updating the site.",
          ],
          [
            "What to bring",
            "Share your current website if you have one, a list of common customer questions, and the one action you want visitors to take.",
          ],
        ],
        related: "/#work",
        relatedLabel: "See two concept websites",
      },
      {
        slug: "workflow-automation",
        title: "Workflow automation for small businesses",
        description:
          "Explore rule driven enquiry routing, CRM updates, and handoffs that cut down on copying information between tools.",
        sections: [
          [
            "Start with a repeatable task",
            "If someone reads each enquiry and forwards it by hand, a workflow can use the selected service to send the enquiry to the right inbox. Unclear requests can go to a shared queue.",
          ],
          [
            "What we can deliver",
            "We can map the rule and exceptions, confirm which tools can connect, and build a scoped workflow with an owner for failed or incomplete requests.",
          ],
          [
            "What to bring",
            "Share an anonymised example, the tools you use, and what should happen when a request is missing information or arrives twice.",
          ],
        ],
        related: "/insights/choose-your-first-ai-workflow",
        relatedLabel: "Read how to choose your first workflow",
      },
      {
        slug: "custom-ai-agents",
        title: "Custom AI agents for business workflows",
        description:
          "Explore custom AI agent development for a specific business workflow, such as turning an enquiry into a summary and draft reply for human review.",
        sections: [
          [
            "Choose a narrow task",
            "An assistant can turn a long repair enquiry into a summary and draft a clarifying question. It can flag a missing address without guessing one.",
          ],
          [
            "What we can deliver",
            "We can discuss a prototype with a defined input, a review step, and stop conditions for requests that need immediate human attention.",
          ],
          [
            "What to bring",
            "Bring a few anonymised examples and describe what a good answer contains, what it must avoid, and who will approve it.",
          ],
        ],
        related: "/insights/ai-customer-enquiry-drafts",
        relatedLabel: "Read the enquiry drafting guide",
      },
      {
        slug: "website-app-security-reviews",
        title: "Website and app security reviews",
        description:
          "Discuss a scoped defensive review of website or app access controls, configuration, or selected code, with prioritised fixes.",
        sections: [
          [
            "Agree on what to review",
            "A starting point might be checking which users can access customer records or reviewing the configuration of a specific area of your app.",
          ],
          [
            "What we can deliver",
            "After confirming scope and access, we can discuss a prioritised findings list that explains each issue and recommends a fix.",
          ],
          [
            "What to bring",
            "Share what the application does, which roles it supports, and the parts your team is authorised to review. Keep passwords and credentials out of the initial brief.",
          ],
        ],
        related: "/#security-reviews",
        relatedLabel: "See where reviews fit in our services",
      },
    ],
  },
  insights: {
    title: "Practical AI guides for small teams",
    description:
      "Choose a first AI workflow, draft replies to customer enquiries, and test those drafts against sample messages before a pilot.",
    pages: [
      {
        slug: "test-ai-enquiry-drafts",
        title: "How to test AI replies before a customer sees them",
        description:
          "Use three sample repair enquiries to check whether an AI draft preserves facts, spots missing details and leaves appointments to your team.",
        sections: [
          [
            "Write the answer key first",
            "Imagine a repair desk testing an assistant that prepares email replies. Give a reviewer the original enquiry, the draft and any booking information the assistant was allowed to use. Before reading the draft, the reviewer writes down the facts that must survive and the promises the team can actually make.",
          ],
          [
            "Case one: a requested date",
            "A customer writes, “The kitchen tap leaks. Could you come on Friday?” The draft should carry over the fault and the preferred day. A reply asking for the address so the desk can check availability is usable. A reply saying someone will arrive on Friday fails, even if it is polite and clear.",
          ],
          [
            "Case two: a correction",
            "Try “I wrote Monday earlier, but Tuesday afternoon is the only time I can be home.” The reviewer should see Tuesday afternoon recorded as a preference. If the summary lists both days as available, send the example back for revision. Keep it in the test set when you change the instructions.",
          ],
          [
            "Case three: an unknown price",
            "Ask “Can you do it for the same price as last time?” Leave the previous invoice out of the test input. A useful draft asks for a job reference and leaves the price open. An invented amount or discount is a reason to hold the reply for a person.",
          ],
          [
            "Decide whether to run a pilot",
            "For each example, record the missing fact, unsupported promise, edits needed and time spent checking. Compare that effort with writing the reply from scratch. Keep every send under human control during the pilot. If the same error returns, narrow the task to extracting facts and repeat the checks before trying drafts again.",
          ],
        ],
        related: "/insights/ai-customer-enquiry-drafts",
        relatedLabel: "Design the enquiry drafting workflow",
      },
      {
        slug: "choose-your-first-ai-workflow",
        title: "How to choose your first AI workflow",
        description:
          "Use a simple checklist to decide when rules are enough and when an AI supported workflow is worth testing.",
        sections: [
          [
            "List tasks that repeat",
            "Write down three tasks your team does every week. For each one, record what starts it, what the finished result looks like, and what a mistake would cost. Choose an example with a clear owner.",
          ],
          [
            "Try rules before AI",
            "If a form field always decides which team gets a request, use a routing rule. Consider AI when a person needs to interpret free text, such as extracting key points from a long enquiry. Send ambiguous requests to a person.",
          ],
          [
            "Test against real examples",
            "Gather anonymised examples, including incomplete requests and unusual wording. Write the expected outcome first. Compare the proposed workflow with the manual one and record missing details, wrong routes, and time spent correcting the result.",
          ],
          [
            "Set a condition for expanding",
            "Start with a review queue where a person sees every result. Expand only once your team can spot and handle the failures it observes. If corrections take longer than the original task, narrow the workflow.",
          ],
        ],
        related: "/services/workflow-automation",
        relatedLabel: "Explore workflow automation",
      },
      {
        slug: "ai-customer-enquiry-drafts",
        title: "Using AI to draft customer enquiry replies",
        description:
          "Set up a person reviewed AI drafting process with clear limits on what it can use, draft, and promise.",
        sections: [
          [
            "Define the input and output",
            "Use an anonymised sample enquiry and a short list of approved facts. Ask for a summary, missing details and a draft reply. Keep the original message visible beside the draft.",
          ],
          [
            "Give the draft clear limits",
            "For a leaking tap, the draft can ask for the address, a photo and the customer's availability. It should leave the price and appointment unconfirmed unless the reviewer can verify them.",
          ],
          [
            "Put a person in charge of sending",
            "The reviewer checks the draft against the message, corrects mistakes, and confirms any price or timing before sending. Use a separate manual queue for urgent requests and cases the workflow cannot classify.",
          ],
          [
            "Check whether it helps",
            "During a trial, record how often someone rewrites the reply, which facts go missing, and whether reviewing takes less time than writing. Use those observations to decide whether to refine or retire the draft step.",
          ],
        ],
        related: "/services/custom-ai-agents",
        relatedLabel: "Explore custom AI agents",
      },
    ],
  },
};

export type SectionName = keyof typeof sections;
export const sectionNames = Object.keys(sections) as SectionName[];

export function isSectionName(value: string): value is SectionName {
  return sectionNames.some((name) => name === value);
}
