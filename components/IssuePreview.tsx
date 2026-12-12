export const reports = [
  { id: "WEB-104", title: "Export stops after the first page", steps: "Open a report with two pages, then choose Export CSV.", expected: "Rows from both pages are included.", observed: "The file contains only the first page." },
  { id: "WEB-103", title: "Search resets after opening a result", steps: "Search for a report, open a result, then go back.", expected: "The search terms and results stay visible.", observed: "The search field is empty." },
];

export function IssuePreview() {
  return <div className="issue-preview"><div className="issue-preview-head"><b>Patchdesk</b><span>Engineering workspace</span></div>
    <div className="issue-sheet"><small>Product support</small><strong>Issue inbox</strong>
      {reports.map(report => <div key={report.id}><code>{report.id}</code><b>{report.title}</b></div>)}
      <aside>Selected report <span>Ready for triage →</span></aside>
    </div>
  </div>;
}
