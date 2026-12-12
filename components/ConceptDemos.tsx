"use client";

import { useState } from "react";
import Image from "next/image";
import { reports } from "./IssuePreview";
import house from "../public/images/home.jpg";

export function IssueDemo() {
  const [selected, select] = useState(0);
  const [routed, setRouted] = useState<string[]>([]);
  const report = reports[selected];
  const assigned = routed.includes(report.id);
  return <div className="issue-demo"><div className="sample-mast"><b>Patchdesk</b><span>Issue triage · Demo</span></div>
    <div className="issue-workbench"><div className="issue-list" role="group" aria-label="Select an issue">{reports.map((item, index) =>
      <button key={item.id} type="button" aria-pressed={selected === index} onClick={() => select(index)}><small>{item.id}</small>{item.title}</button>
    )}</div><div className="issue-details" aria-live="polite"><small>{report.id}</small><h3>{report.title}</h3>
      <dl>{[["Steps to reproduce", report.steps], ["Expected", report.expected], ["Observed", report.observed], ["Queue", assigned ? "Engineering" : "Support inbox"]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <button type="button" className="sample-action" onClick={() => setRouted(ids => assigned ? ids.filter(id => id !== report.id) : [...ids, report.id])}>{assigned ? "Return to support" : "Route to engineering"}</button>
    </div></div>
  </div>;
}

export function RepairDemo() {
  const [service, setService] = useState("Plumbing");
  const [zip, setZip] = useState("");
  const [review, setReview] = useState(false);
  return <div className="sample repair-sample">
    <div className="sample-mast"><b>Hearth Home Care</b><span>Home repairs</span></div>
    <div className="repair-layout">
      <div className="house-photo"><Image src={house} fill alt="Exterior of a modern home" sizes="(max-width:700px) 86vw, 38vw"/></div>
      <div className="repair-fields">
        {review ? <><h3>Request summary</h3><p role="status">{service} enquiry for ZIP code {zip}. A dispatcher would use these details to check the service area.</p><button className="sample-action" onClick={() => setReview(false)}>Edit request</button></>
        : <form onSubmit={(event) => {event.preventDefault();setReview(true);}}>
          <h3>Request a quote.</h3>
          <label>Service needed<select value={service} onChange={e => setService(e.target.value)}><option>Plumbing</option><option>Carpentry</option><option>General repair</option></select></label>
          <label>Sample ZIP code<input required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} placeholder="e.g. 10001" value={zip} onChange={e => setZip(e.target.value)}/></label>
          <button className="sample-action" type="submit">Preview request <span aria-hidden="true">→</span></button>
        </form>}
      </div>
    </div>
  </div>;
}
