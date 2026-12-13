import { moreInsights } from "./resources";

export interface Article {
  slug: string;
  title: string;
  description: string;
  sections: string[][];
  related: string;
  relatedLabel: string;
}

export const insights: Article[] = [
  ...moreInsights,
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
    related: "/services/ai-automation",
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
    related: "/services/ai-agents",
    relatedLabel: "Explore custom AI agents",
  },
];
