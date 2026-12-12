"use client";

import Image from "next/image";
import { useId, useState } from "react";
import chair from "../public/images/lounge-chair.jpg";
import table from "../public/images/desk.jpg";
import { ArrowDownIcon, ArrowRightIcon, ChatCircleIcon, CheckIcon } from "./Icons";
import "./demos.css";

const pieces = [
  {
    sku: "OF 214",
    name: "Upholstered lounge chair",
    category: "Living seating",
    price: "₹12,450",
    spec: "Kiln dried teak frame · Woven cotton linen",
    availability: "Showroom display ready · 14 day lead time",
    photo: chair,
  },
  {
    sku: "OF 108",
    name: "Round oak side table",
    category: "Occasional tables",
    price: "₹4,890",
    spec: "Solid oak top · 45 cm diameter",
    availability: "In stock · Dispatch in 3 working days",
    photo: table,
  },
];

export function CatalogueFlow() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [enquiring, setEnquiring] = useState(false);
  const selectId = useId();
  const item = pieces[selectedIndex];

  const handleSelect = (nextIndex: number) => {
    setSelectedIndex(nextIndex);
    setEnquiring(false);
  };

  return (
    <div className="demo-frame catalogue-flow">
      <div className="demo-toolbar">
        <div className="demo-toolbar-brand">
          <span className="demo-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="title-4">Oak &amp; Form</span>
        </div>
        <span className="demo-badge caption-4">Concept sample · Living collection</span>
      </div>

      <div className="catalogue-body">
        <div className="catalogue-media">
          <Image
            src={item.photo}
            fill
            alt={`${item.name} from the Oak & Form concept catalogue`}
            sizes="(max-width: 768px) 92vw, 320px"
          />
          <span className="media-pill caption-4">Sample product photo</span>
        </div>

        <div className="catalogue-controls">
          <div className="catalogue-tabs" role="group" aria-label="Choose a sample furniture piece">
            {pieces.map((piece, index) => (
              <button
                key={piece.sku}
                type="button"
                className={`catalogue-tab caption-3 ${selectedIndex === index ? "is-selected" : ""}`}
                aria-pressed={selectedIndex === index}
                onClick={() => handleSelect(index)}
              >
                {piece.name}
              </button>
            ))}
          </div>

          <div className="field-group">
            <label htmlFor={selectId} className="caption-3 field-label">
              Browse collection
            </label>
            <select
              id={selectId}
              className="field-control body-3"
              value={selectedIndex}
              onChange={(event) => handleSelect(Number(event.target.value))}
            >
              {pieces.map((piece, index) => (
                <option value={index} key={piece.sku}>
                  {piece.name} ({piece.price})
                </option>
              ))}
            </select>
          </div>

          <div className="catalogue-meta">
            <div className="catalogue-price-row">
              <span className="caption-4">{item.sku} · {item.category}</span>
              <strong className="heading-5">{item.price}</strong>
            </div>
            <p className="body-6">{item.spec}</p>
            <p className="caption-4 catalogue-stock">{item.availability}</p>
          </div>

          <div className="catalogue-actions">
            <button
              type="button"
              className="btn-primary button-sm"
              aria-expanded={enquiring}
              onClick={() => setEnquiring((prev) => !prev)}
            >
              <ChatCircleIcon size={16} />
              <span>{enquiring ? "Hide enquiry draft" : "Preview showroom enquiry"}</span>
            </button>
          </div>

          {enquiring && (
            <div className="demo-status-card" role="status" aria-live="polite">
              <p className="caption-3 status-title">
                <CheckIcon size={14} />
                <span>Sample enquiry message prepared</span>
              </p>
              <p className="body-6">
                “Hello Oak &amp; Form, is the {item.name.toLowerCase()} ({item.sku}, listed at{" "}
                {item.price}) available to inspect in the showroom this week?”
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const stages = [
  {
    step: "01",
    tabLabel: "Enquiry received",
    badge: "Web form · 09:42",
    headline: "“My kitchen tap leaks. Can someone come on Friday?”",
    detail:
      "The customer’s original message stays attached to the record. Missing details (ZIP code and a tap photo) are flagged before anyone replies.",
    tags: ["Topic: Plumbing", "Preferred day: Friday", "Missing: ZIP code, photo"],
  },
  {
    step: "02",
    tabLabel: "AI draft prepared",
    badge: "Draft ready · 09:42",
    headline: "“Could you share your ZIP code and a photo of the tap?”",
    detail:
      "The assistant summarises the fault and prepares a polite clarifying question without guessing an arrival time or quoting a price.",
    tags: ["No price promised", "No slot booked", "Summary attached"],
  },
  {
    step: "03",
    tabLabel: "Human review",
    badge: "Team queue · Pending approval",
    headline: "A dispatcher checks the service area and Friday calendar.",
    detail:
      "Your team member reads the summary beside the original message, adjusts the wording if needed, and decides when to send.",
    tags: ["Dispatcher owns reply", "One click approve or edit", "Audit trail kept"],
  },
];

export function WorkflowDemo() {
  const [step, setStep] = useState(0);
  const [approved, setApproved] = useState(false);
  const current = stages[step];

  const handleSelectStep = (nextStep: number) => {
    setStep(nextStep);
    if (nextStep !== 2) {
      setApproved(false);
    }
  };

  return (
    <aside className="workflow-demo" id="workflow" tabIndex={-1} aria-labelledby="workflow-title">
      <div className="workflow-header">
        <div>
          <p className="eyebrow caption-3">Illustrative workflow · Sample enquiry</p>
          <h3 id="workflow-title" className="heading-4">
            From customer message to reviewed reply
          </h3>
        </div>
        <span className="demo-badge caption-4">3 step preview · Runs in browser</span>
      </div>

      <div className="workflow-steps" role="group" aria-label="Explore the workflow stages">
        {stages.map((item, index) => (
          <div key={item.step} className="workflow-step-wrap">
            <button
              type="button"
              className={`workflow-step-btn button-sm ${step === index ? "is-active" : ""}`}
              aria-pressed={step === index}
              onClick={() => handleSelectStep(index)}
            >
              <span className="caption-3 step-number">{item.step}</span>
              <span>{item.tabLabel}</span>
            </button>
            {index < stages.length - 1 && (
              <span className="workflow-connector" aria-hidden="true">
                <span className="connector-desktop">
                  <ArrowRightIcon size={16} />
                </span>
                <span className="connector-mobile">
                  <ArrowDownIcon size={16} />
                </span>
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="workflow-panel" aria-live="polite">
        <div className="workflow-panel-head">
          <span className="caption-3 workflow-stage-badge">{current.badge}</span>
          <span className="caption-4">Step {current.step} of 03</span>
        </div>

        <p className="title-1 workflow-quote">{current.headline}</p>
        <p className="body-3 workflow-detail">{current.detail}</p>

        <ul className="workflow-tags" aria-label="Stage notes">
          {current.tags.map((tag) => (
            <li key={tag} className="caption-4 workflow-tag">
              {tag}
            </li>
          ))}
        </ul>

        {step === 2 && (
          <div className="workflow-review-actions">
            <button
              type="button"
              className={approved ? "btn-secondary button-sm" : "btn-primary button-sm"}
              aria-pressed={approved}
              onClick={() => setApproved((prev) => !prev)}
            >
              <CheckIcon size={16} />
              <span>{approved ? "Reset sample review" : "Simulate team approval"}</span>
            </button>
            {approved && (
              <p className="caption-1 workflow-approved-note" role="status">
                Sample draft approved by dispatcher. Ready to send once connected to your inbox.
              </p>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
