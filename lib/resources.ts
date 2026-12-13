import type { Article } from "./launch-content";

export const moreInsights: Article[] = [
  {
    slug: "plan-a-business-website",
    title: "Plan a website around the first enquiry",
    description:
      "Work backwards from a useful first conversation to decide what goes on a service page.",
    sections: [
      [
        "Start at the reply",
        "Take a recent enquiry and write the first useful reply your team could send. Underline every detail that reply depends on. A training provider might need the topic, group size and preferred month. Those details belong near the workshop description.",
      ],
      [
        "Let the page answer a question",
        "List the questions a visitor asks before sharing their email. Explain who the service suits, how the engagement starts and what the visitor can expect to prepare. Put specific material next to the decision it informs.",
      ],
      [
        "Walk through the handoff",
        "Use a phone to read the service page and complete a sample enquiry. Ask the person who normally replies to use only the details collected. Remove fields they never use and add guidance where they still need to guess.",
      ],
    ],
    related: "/services/business-websites",
    relatedLabel: "Explore business websites",
  },
  {
    slug: "review-website-access",
    title: "A business owner's guide to website access",
    description:
      "Use an ordinary staff handover to review accounts, permissions and ownership.",
    sections: [
      [
        "Make an access map",
        "Write down where the domain, hosting, content and enquiry records are managed. For each system, identify a business owner and the roles that need access. Record account names in the inventory and keep credentials in the team's approved password manager.",
      ],
      [
        "Walk through a change of role",
        "Imagine an editor moves to a role outside the website team. Ask the owner to show how editing access would be removed, who can approve the change and how the team would confirm the result. Use a test account where possible.",
      ],
      [
        "Check the recovery path",
        "Confirm that the business controls the recovery mailbox and knows who can restore access. Agree a review date and repeat the checklist after staff changes or a new integration.",
      ],
    ],
    related: "/services/secure-websites",
    relatedLabel: "Explore secure website development",
  },
  {
    slug: "scope-an-internal-tool",
    title: "When a spreadsheet becomes an internal tool",
    description:
      "Identify which decisions, records and handoffs a first software release needs to support.",
    sections: [
      [
        "Follow one row",
        "Choose a row representing a piece of work. Ask who creates it, which values can change and what marks it complete. If two colleagues update separate copies, capture where they reconcile them and what happens when they disagree.",
      ],
      [
        "Name the decisions",
        "For an intake queue, the decisions might be accept, request details or close. Sketch those actions beside the fields a reviewer needs. Leave rarely used reports on a separate list until the main journey works.",
      ],
      [
        "Test a first release",
        "Run a small set of anonymised records through a prototype beside the existing sheet. Check missing fields, ownership changes and how to export the results. Agree when the old sheet can be retired and who owns the new workflow.",
      ],
    ],
    related: "/services/custom-software",
    relatedLabel: "Explore custom software",
  },
  {
    slug: "map-a-digital-handoff",
    title: "Start digital transformation with one handoff",
    description:
      "Find a manageable first change by tracing how a request moves between two people.",
    sections: [
      [
        "Observe the exchange",
        "Sit with the person receiving the request. Write down where it arrives, what they copy, what they check and where they pass it on. Include the side conversations that keep the process working.",
      ],
      [
        "Choose a useful change",
        "A shared intake form may be enough if every request follows the same route. If staff interpret open-ended messages, try a draft summary that a person can correct. Pick the smallest change whose effect you can observe.",
      ],
      [
        "Keep a way back",
        "Assign someone to watch the first handoffs and record mistakes or rework. Keep the manual route available while you test. Decide together whether to adjust the process, broaden it or return to the original method.",
      ],
    ],
    related: "/services/ai-automation",
    relatedLabel: "Explore workflow automation",
  },
];
