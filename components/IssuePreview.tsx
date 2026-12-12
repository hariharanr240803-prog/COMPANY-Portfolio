export type SampleIssue = {
  id: string;
  title: string;
  reportedOn: string;
  severity: string;
  steps: string;
  expected: string;
  observed: string;
};

export const reports: SampleIssue[] = [
  {
    id: "PD 104",
    title: "Export stops after the first page",
    reportedOn: "14 Oct · 09:18",
    severity: "High priority",
    steps: "Open a report with two pages, then choose Export CSV.",
    expected: "Rows from both pages are included.",
    observed: "The file contains only the first page.",
  },
  {
    id: "PD 103",
    title: "Search resets after opening a result",
    reportedOn: "11 Oct · 16:42",
    severity: "Medium priority",
    steps: "Search for a report, open a result, then go back.",
    expected: "The search terms and results stay visible.",
    observed: "The search field is empty.",
  },
];
