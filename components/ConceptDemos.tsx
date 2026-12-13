"use client";
import { useState } from "react";
import type { DemoKind } from "../lib/projects";
import AssistantDemo from "./AssistantDemo";
import { ArrowRightIcon, CheckIcon, GitBranchIcon } from "./Icons";
import "./demos.css";

const routes = {
  "Workshop booking": {
    queue: "Bookings",
    draft: "Which dates and group size should we check?",
  },
  "Course materials": {
    queue: "Learning support",
    draft: "Which workshop pack do you need help with?",
  },
};
function Workflow() {
  const [topic, setTopic] = useState<keyof typeof routes>("Workshop booking");
  const [stage, setStage] = useState(0);
  const steps = [
    "Submit enquiry",
    "Capture details",
    "Categorise request",
    "Generate notification",
    "Prepare follow-up",
  ];
  const result = [
    "Choose a sample enquiry to begin.",
    "Sample enquiry submitted through the website form.",
    "A sample enquiry record now holds the topic and source.",
    "Assigned to " + routes[topic].queue + " using the selected topic.",
    "Local notification prepared for the " + routes[topic].queue + " queue.",
    routes[topic].draft,
  ];
  return (
    <div className="workflow-demo">
      <label>
        Sample website enquiry
        <select
          value={topic}
          onChange={(e) => {
            setTopic(e.target.value as keyof typeof routes);
            setStage(0);
          }}
        >
          {Object.keys(routes).map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <ol className="stage-list">
        {steps.map((name, index) => (
          <li data-done={index < stage} key={name}>
            <span>{index < stage ? <CheckIcon size={13} /> : index + 1}</span>
            {name}
          </li>
        ))}
      </ol>
      <div className="demo-output" role="status">
        <b>{stage === 5 ? "Draft for review" : "Workflow status"}</b>
        <p>{result[stage]}</p>
      </div>
      <button
        className="btn-primary button-sm"
        onClick={() => setStage(stage === 5 ? 0 : stage + 1)}
      >
        {stage === 5 ? "Reset workflow" : steps[stage]}
        <ArrowRightIcon size={16} />
      </button>
    </div>
  );
}
function Website() {
  const [summary, setSummary] = useState("");
  return (
    <div className="website-demo">
      <div className="mini-mast">
        Learning studio <span>Group workshops</span>
      </div>
      <div className="mini-hero">
        <div>
          <small>Professional development</small>
          <h3>Make room for better work.</h3>
          <p>
            Practical, facilitator-led sessions for small teams, online or on
            site.
          </p>
        </div>
        <div className="paper-art" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>
      <p className="mini-services">
        <strong>Workshops</strong> · Team planning · Customer communication
      </p>
      <form
        onChange={() => setSummary("")}
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setSummary(
            "Local enquiry preview · " +
              data.get("topic") +
              " for " +
              data.get("size") +
              " people.",
          );
        }}
      >
        <label>
          Workshop
          <select name="topic">
            <option>Team planning</option>
            <option>Customer communication</option>
          </select>
        </label>
        <label>
          Group size
          <input
            required
            type="number"
            name="size"
            min="1"
            max="500"
            placeholder="e.g. 8"
          />
        </label>
        <button className="btn-primary button-sm">Preview enquiry</button>
      </form>
      <p role="status">{summary}</p>
    </div>
  );
}
const permissions = {
  Reviewer: [true, true, false],
  Manager: [true, true, true],
  Guest: [true, false, false],
};
function Access() {
  const [role, setRole] = useState<keyof typeof permissions>("Reviewer");
  return (
    <div className="access-demo">
      <label>
        Preview role
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as keyof typeof permissions)}
        >
          {Object.keys(permissions).map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <ul className="permission-list" aria-live="polite">
        {["View sample record", "Add review notes", "Approve export"].map(
          (action, i) => (
            <li key={action}>
              {action}
              <span>{permissions[role][i] ? "Allowed" : "Restricted"}</span>
            </li>
          ),
        )}
      </ul>
      <p className="demo-caption">
        Illustrative role policy. A production system must enforce permissions
        on the server.
      </p>
    </div>
  );
}
function Board() {
  const [states, setStates] = useState([0, 1]);
  const stages = ["Received", "In review", "Ready for handover"];
  return (
    <div className="board-demo">
      <ul className="permission-list">
        {["Workshop planning request", "Course materials request"].map(
          (title, index) => (
            <li key={title}>
              <div>
                <b>{title}</b>
                <p aria-live="polite">{stages[states[index]]}</p>
              </div>
              <button
                className="demo-chip"
                disabled={states[index] === 2}
                onClick={() =>
                  setStates(states.map((n, i) => (i === index ? n + 1 : n)))
                }
              >
                {states[index] === 2 ? "Complete" : "Advance"}
              </button>
            </li>
          ),
        )}
      </ul>
      <button
        className="btn-secondary button-sm"
        onClick={() => setStates([0, 1])}
      >
        Reset board
      </button>
    </div>
  );
}
export const demoTitles: Record<DemoKind, string> = {
  workflow: "Enquiry workflow",
  support: "Customer support assistant",
  documents: "Document assistant",
  website: "Business website",
  access: "Access policy explorer",
  board: "Operations board",
};
const descriptions: Record<DemoKind, string> = {
  workflow: "Step through a rule-based handoff using a sample enquiry.",
  support:
    "Ask about the sample desk. Replies come from a fixed set of local answers.",
  documents:
    "Explore a short sample policy with prewritten, passage-linked answers.",
  website:
    "Try a workshop enquiry using sample information. The preview stays on this page.",
  access: "Compare the actions available to each role in a sample policy.",
  board:
    "Move sample requests through review. Changes last for this session on the page.",
};
export function DemoScreen({ kind }: { kind: DemoKind }) {
  return (
    <div className="demo-screen">
      <div className="demo-titlebar">
        <span>
          <GitBranchIcon size={16} /> Business workspace
        </span>
        <small>Local demo</small>
      </div>
      <div className="demo-inner">
        <h3>{demoTitles[kind]}</h3>
        <p className="demo-caption">{descriptions[kind]}</p>
        {kind === "workflow" && <Workflow />}
        {(kind === "support" || kind === "documents") && (
          <AssistantDemo key={kind} documentMode={kind === "documents"} />
        )}
        {kind === "website" && <Website />}
        {kind === "access" && <Access />}
        {kind === "board" && <Board />}
      </div>
    </div>
  );
}
