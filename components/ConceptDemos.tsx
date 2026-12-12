"use client";

import Image from "next/image";
import { useId, useState } from "react";
import house from "../public/images/home.jpg";
import { ArrowRightIcon, CheckIcon, WarningCircleIcon } from "./Icons";
import { reports } from "./IssuePreview";
import "./demos.css";

export function IssueDemo() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [routedIds, setRoutedIds] = useState<string[]>([]);
  const report = reports[selectedIndex];
  const isAssigned = routedIds.includes(report.id);

  const toggleRoute = () => {
    setRoutedIds((prev) =>
      isAssigned ? prev.filter((id) => id !== report.id) : [...prev, report.id]
    );
  };

  return (
    <div className="demo-frame issue-demo">
      <div className="demo-toolbar demo-toolbar-dark">
        <div className="demo-toolbar-brand">
          <span className="demo-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="title-4">Patchdesk</span>
        </div>
        <span className="demo-badge-dark caption-4">
          Concept sample · {routedIds.length} of {reports.length} routed
        </span>
      </div>

      <div className="issue-workbench">
        <div className="issue-list" role="group" aria-label="Select a sample issue">
          <p className="caption-3 issue-list-heading">Support inbox queue</p>
          {reports.map((item, index) => {
            const itemRouted = routedIds.includes(item.id);
            const active = selectedIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                className={`issue-item-btn ${active ? "is-selected" : ""}`}
                aria-pressed={active}
                onClick={() => setSelectedIndex(index)}
              >
                <span className="issue-item-top">
                  <span className="caption-3 issue-id">{item.id}</span>
                  <span className={`issue-pill caption-5 ${itemRouted ? "is-routed" : ""}`}>
                    {itemRouted ? "Engineering" : "Inbox"}
                  </span>
                </span>
                <span className="title-4 issue-item-title">{item.title}</span>
                <span className="caption-5 issue-item-meta">
                  {item.reportedOn} · {item.severity}
                </span>
              </button>
            );
          })}
        </div>

        <div className="issue-details" aria-live="polite">
          <div className="issue-details-head">
            <span className="caption-3 issue-id">{report.id}</span>
            <span className="caption-4">{report.reportedOn}</span>
          </div>
          <h3 className="heading-5 issue-details-title">{report.title}</h3>

          <dl className="issue-dl">
            <div>
              <dt className="caption-3">Steps to reproduce</dt>
              <dd className="body-6">{report.steps}</dd>
            </div>
            <div>
              <dt className="caption-3">Expected</dt>
              <dd className="body-6">{report.expected}</dd>
            </div>
            <div>
              <dt className="caption-3">Observed</dt>
              <dd className="body-6">{report.observed}</dd>
            </div>
            <div>
              <dt className="caption-3">Assigned queue</dt>
              <dd className="body-4">
                {isAssigned ? "Engineering triage queue" : "Support inbox"}
              </dd>
            </div>
          </dl>

          <div className="issue-actions">
            <button
              type="button"
              className={isAssigned ? "btn-secondary button-sm" : "btn-primary button-sm"}
              onClick={toggleRoute}
            >
              {isAssigned ? <CheckIcon size={16} /> : <ArrowRightIcon size={16} />}
              <span>{isAssigned ? "Return to support inbox" : "Route to engineering"}</span>
            </button>
            <p className="caption-5">Sample issue data · Runs locally in your browser.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RepairDemo() {
  const [service, setService] = useState("Plumbing");
  const [zip, setZip] = useState("");
  const [zipError, setZipError] = useState("");
  const [review, setReview] = useState(false);

  const serviceId = useId();
  const zipId = useId();
  const zipHintId = useId();
  const zipErrorId = useId();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = zip.trim();

    if (!cleaned) {
      setZipError("Enter a 5 digit sample US ZIP code to preview the summary.");
      return;
    }

    if (!/^\d{5}$/.test(cleaned)) {
      setZipError("Use 5 numbers for the sample US ZIP code, such as 78704.");
      return;
    }

    setZipError("");
    setReview(true);
  };

  return (
    <div className="demo-frame repair-sample">
      <div className="demo-toolbar">
        <div className="demo-toolbar-brand">
          <span className="demo-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="title-4">Hearth Home Care</span>
        </div>
        <span className="demo-badge caption-4">Concept sample · Home repairs</span>
      </div>

      <div className="repair-layout">
        <div className="house-photo">
          <Image
            src={house}
            fill
            alt="Exterior of a residential home used in the Hearth Home Care quote request concept"
            sizes="(max-width: 768px) 92vw, 340px"
          />
          <span className="media-pill caption-4">Sample service area</span>
        </div>

        <div className="repair-fields">
          {review ? (
            <div className="repair-summary" role="status" aria-live="polite">
              <span className="caption-3 status-title">
                <CheckIcon size={15} />
                <span>Sample request ready for dispatch</span>
              </span>
              <h3 className="heading-5">Request summary</h3>
              <dl className="repair-summary-list">
                <div>
                  <dt className="caption-3">Repair type</dt>
                  <dd className="body-2">{service}</dd>
                </div>
                <div>
                  <dt className="caption-3">Sample ZIP code</dt>
                  <dd className="body-2">{zip.trim()}</dd>
                </div>
              </dl>
              <p className="body-6">
                Next step: a dispatcher checks coverage for ZIP code {zip.trim()} before
                quoting pricing or booking a visit.
              </p>
              <button
                type="button"
                className="btn-secondary button-sm"
                onClick={() => setReview(false)}
              >
                Edit sample request
              </button>
            </div>
          ) : (
            <form className="repair-form" noValidate onSubmit={handleSubmit}>
              <div>
                <p className="caption-4 repair-kicker">United States quote preview</p>
                <h3 className="heading-5">Request a repair quote</h3>
              </div>

              <div className="field-group">
                <label htmlFor={serviceId} className="caption-3 field-label">
                  Service needed
                </label>
                <select
                  id={serviceId}
                  className="field-control body-3"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                >
                  <option value="Plumbing">Plumbing</option>
                  <option value="Carpentry">Carpentry</option>
                  <option value="General repair">General repair</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor={zipId} className="caption-3 field-label">
                  Sample ZIP code
                </label>
                <input
                  id={zipId}
                  className={`field-control body-3 ${zipError ? "is-invalid" : ""}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="78704"
                  value={zip}
                  aria-invalid={Boolean(zipError)}
                  aria-describedby={zipError ? `${zipHintId} ${zipErrorId}` : zipHintId}
                  onChange={(event) => {
                    const nextVal = event.target.value;
                    setZip(nextVal);
                    if (zipError && /^\d{5}$/.test(nextVal.trim())) {
                      setZipError("");
                    }
                  }}
                />
                <span id={zipHintId} className="caption-5 field-hint">
                  Enter 5 digits such as 78704 or 10001. No information is submitted.
                </span>
                {zipError && (
                  <p id={zipErrorId} className="caption-3 field-error" role="alert">
                    <WarningCircleIcon size={15} />
                    <span>{zipError}</span>
                  </p>
                )}
              </div>

              <button className="btn-primary button-sm repair-submit" type="submit">
                <span>Preview request</span>
                <ArrowRightIcon size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
