"use client";
import { useEffect, useState, type FormEvent } from "react";
import { company } from "../lib/company";
import { getContactChannels } from "../lib/contact";
import { services } from "../lib/services";
import { CopyIcon, DownloadSimpleIcon } from "./Icons";

const fields = [
  "Full name",
  "Email address",
  "Business / company name",
  "Service required",
  "Estimated budget",
  "Project timeline",
  "Project description",
];
export default function BriefBuilder() {
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const channels = getContactChannels();
  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const brief = [
      "Project brief",
      ...fields.map(
        (label) =>
          label +
          ": " +
          (String(data.get(label) || "").trim() || "Not specified"),
      ),
    ].join("\n\n");
    const button = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null;
    const action = button?.value;
    if (action === "copy") {
      try {
        await navigator.clipboard.writeText(brief);
        setMessage("Brief copied. You can paste it into a message.");
      } catch {
        setMessage(
          "Clipboard access is unavailable. Download the brief to save a copy.",
        );
      }
    } else if (action === "email") {
      window.location.href =
        "mailto:" +
        channels.email +
        "?subject=Project%20brief&body=" +
        encodeURIComponent(brief);
      setMessage("Finish sending the brief in your email app.");
    } else if (action === "whatsapp") {
      window.open(
        "https://wa.me/" +
          channels.whatsapp +
          "?text=" +
          encodeURIComponent(brief),
        "_blank",
        "noopener,noreferrer",
      );
      setMessage("Review and send the brief in WhatsApp.");
    } else {
      const url = URL.createObjectURL(
        new Blob([brief], { type: "text/plain;charset=utf-8" }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = "project-brief.txt";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage("Your brief is ready to download. Nothing has been sent.");
    }
  }
  return (
    <form
      className="brief-builder"
      onSubmit={prepare}
      onChange={() => setMessage("")}
    >
      <p>
        Prepare a brief to download or copy. Your details stay in this browser
        until you choose to share them.
      </p>
      <noscript>
        <a className="inline-action" href="/project-brief.txt" download>
          Download a blank project brief
        </a>
      </noscript>
      <fieldset disabled={!ready} className="brief-fields">
        <legend className="visually-hidden">Project details</legend>
        <div className="brief-grid">
          <label>
            Full name
            <input
              name={fields[0]}
              autoComplete="name"
              required
              pattern=".*\S.*"
              maxLength={100}
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              name={fields[1]}
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          <label>
            Business / company name (optional)
            <input
              name={fields[2]}
              autoComplete="organization"
              maxLength={160}
            />
          </label>
          <label>
            Service required
            <select name={fields[3]} defaultValue="Not Sure Yet">
              {services.map((service) => (
                <option key={service.slug}>
                  {service.enquiryLabel || service.title}
                </option>
              ))}
              <option>Not Sure Yet</option>
            </select>
          </label>
          <label>
            Estimated budget (INR)
            <select name={fields[4]}>
              {company.budgets.map((budget) => (
                <option key={budget}>{budget}</option>
              ))}
            </select>
          </label>
          <label>
            Project timeline (optional)
            <input
              name={fields[5]}
              placeholder="Target date or time frame"
              maxLength={100}
            />
          </label>
        </div>
        <label>
          Project description
          <textarea
            name={fields[6]}
            required
            rows={4}
            maxLength={3000}
            placeholder="What would you like customers or your team to be able to do?"
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Describe your project.",
              )
            }
          />
        </label>
        <div className="brief-actions">
          <button className="btn-primary button-sm" value="download">
            <DownloadSimpleIcon size={16} /> Download brief
          </button>
          <button className="btn-secondary button-sm" value="copy">
            <CopyIcon size={16} /> Copy brief
          </button>
          {channels.email && (
            <button className="btn-secondary button-sm" value="email">
              Open email draft
            </button>
          )}
          {channels.whatsapp && (
            <button className="btn-secondary button-sm" value="whatsapp">
              Open in WhatsApp
            </button>
          )}
        </div>
      </fieldset>
      <p role="status">{message}</p>
    </form>
  );
}
