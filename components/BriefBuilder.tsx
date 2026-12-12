"use client";

import { useId, useState } from "react";
import { CheckIcon, CopyIcon, DownloadSimpleIcon, WarningCircleIcon } from "./Icons";
import "./demos.css";

type BriefErrors = {
  name?: string;
  email?: string;
  goal?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function BriefBuilder({ companyEmail }: { companyEmail?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [timezone, setTimezone] = useState("");
  const [goal, setGoal] = useState("");
  const [errors, setErrors] = useState<BriefErrors>({});
  const [statusMessage, setStatusMessage] = useState("");

  const nameId = useId();
  const emailId = useId();
  const timezoneId = useId();
  const goalId = useId();
  const nameErrId = useId();
  const emailErrId = useId();
  const goalErrId = useId();

  const validate = (): BriefErrors => {
    const next: BriefErrors = {};
    if (!name.trim()) {
      next.name = "Enter your name or business name.";
    }
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      next.email = "Enter an email address for your brief header.";
    } else if (!EMAIL_PATTERN.test(cleanEmail)) {
      next.email = "Enter a valid email address, such as name@company.com.";
    }
    if (goal.trim().length < 15) {
      next.goal = "Describe what a customer or teammate should be able to do (at least 15 characters).";
    }
    return next;
  };

  const buildBriefText = () => {
    return [
      "Project brief",
      "",
      `Name or business: ${name.trim()}`,
      `Reply email: ${email.trim()}`,
      `Country or time zone: ${timezone.trim() || "Not specified"}`,
      "",
      "What a customer or teammate should be able to do:",
      goal.trim(),
      "",
      "Additional notes, links or target dates:",
      "[Add any relevant links, examples or dates before sending]",
      "",
    ].join("\n");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage("");
      return;
    }

    const content = buildBriefText();
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "project-brief.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setStatusMessage("Brief prepared and downloaded as project-brief.txt.");
  };

  const handleCopy = async () => {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage("");
      return;
    }

    try {
      await navigator.clipboard.writeText(buildBriefText());
      setStatusMessage("Brief copied to your clipboard.");
    } catch {
      setStatusMessage("Could not copy automatically. Use Download filled brief instead.");
    }
  };

  const clearFieldError = (field: keyof BriefErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const canSendEmail = Boolean(companyEmail && Object.keys(validate()).length === 0);

  return (
    <form className="brief-builder" noValidate onSubmit={handleSubmit}>
      <div className="brief-builder-head">
        <h3 className="heading-6">Prepare your project brief</h3>
        <p className="caption-2">
          Formatted locally in your browser so you can save or copy a clean summary.
        </p>
      </div>

      <div className="brief-grid">
        <div className="field-group">
          <label htmlFor={nameId} className="caption-3 field-label">
            Name or business
          </label>
          <input
            id={nameId}
            className={`field-control body-3 ${errors.name ? "is-invalid" : ""}`}
            type="text"
            placeholder="e.g. Northside Repairs"
            value={name}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? nameErrId : undefined}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
          />
          {errors.name && (
            <p id={nameErrId} className="caption-3 field-error" role="alert">
              <WarningCircleIcon size={15} />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="field-group">
          <label htmlFor={emailId} className="caption-3 field-label">
            Your email address
          </label>
          <input
            id={emailId}
            className={`field-control body-3 ${errors.email ? "is-invalid" : ""}`}
            type="email"
            placeholder="name@company.com"
            value={email}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? emailErrId : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
          />
          {errors.email && (
            <p id={emailErrId} className="caption-3 field-error" role="alert">
              <WarningCircleIcon size={15} />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="field-group">
        <label htmlFor={timezoneId} className="caption-3 field-label">
          Country or time zone (optional)
        </label>
        <input
          id={timezoneId}
          className="field-control body-3"
          type="text"
          placeholder="e.g. India (IST) or US Central"
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
        />
      </div>

      <div className="field-group">
        <label htmlFor={goalId} className="caption-3 field-label">
          What should customers or your team be able to do?
        </label>
        <textarea
          id={goalId}
          className={`field-control field-textarea body-3 ${errors.goal ? "is-invalid" : ""}`}
          rows={3}
          placeholder="Describe today's bottleneck and what a successful first version would handle."
          value={goal}
          aria-required="true"
          aria-invalid={Boolean(errors.goal)}
          aria-describedby={errors.goal ? goalErrId : undefined}
          onChange={(e) => {
            setGoal(e.target.value);
            clearFieldError("goal");
          }}
        />
        {errors.goal && (
          <p id={goalErrId} className="caption-3 field-error" role="alert">
            <WarningCircleIcon size={15} />
            <span>{errors.goal}</span>
          </p>
        )}
      </div>

      <div className="brief-actions">
        <button type="submit" className="btn-secondary button-sm">
          <DownloadSimpleIcon size={16} />
          <span>Download filled brief</span>
        </button>
        <button type="button" className="btn-ghost button-sm" onClick={handleCopy}>
          <CopyIcon size={16} />
          <span>Copy brief text</span>
        </button>
        {canSendEmail && companyEmail && (
          <a
            className="btn-primary button-sm"
            href={`mailto:${companyEmail}?subject=${encodeURIComponent(`Project brief from ${name.trim()}`)}&body=${encodeURIComponent(buildBriefText())}`}
          >
            <span>Open in email app</span>
          </a>
        )}
      </div>

      {statusMessage && (
        <p className="demo-status-card caption-1 status-title" role="status" aria-live="polite">
          <CheckIcon size={16} />
          <span>{statusMessage}</span>
        </p>
      )}
    </form>
  );
}
