import {
  CheckIcon,
  GitBranchIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "./Icons";

export default function ServicePreview({ kind }: { kind: number }) {
  return (
    <div className={"service-preview preview-" + kind} aria-hidden="true">
      {kind === 0 && (
        <div className="preview-route">
          <span>New enquiry</span>
          <i />
          <span>
            <GitBranchIcon size={18} />
            Route to team
          </span>
          <i />
          <span>
            <CheckIcon size={18} />
            Ready for review
          </span>
        </div>
      )}
      {kind === 1 && (
        <div className="preview-conversation">
          <span>Where can I find the policy?</span>
          <div>
            <SparkleIcon size={18} />
            <p>
              Here's the relevant passage.<small>Source · Team handbook</small>
            </p>
          </div>
        </div>
      )}
      {kind === 2 && (
        <div className="preview-web">
          <div>
            <i />
            <i />
            <i />
          </div>
          <strong>
            A better first
            <br />
            impression.
          </strong>
          <span>
            Services <b>Get in touch ↗</b>
          </span>
        </div>
      )}
      {kind === 3 && (
        <div className="preview-security">
          <ShieldCheckIcon size={36} />
          <div>
            <strong>Access with intention.</strong>
            <p>
              Reviewer <span>View & comment</span>
            </p>
            <p>
              Manager <span>Review & approve</span>
            </p>
          </div>
        </div>
      )}
      {kind === 4 && (
        <div className="preview-board">
          {["Received", "In review", "Ready"].map((label, i) => (
            <div key={label}>
              <small>{label}</small>
              <span />
              <span className={i === 1 ? "board-active" : ""} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
