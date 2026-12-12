import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, GitBranchIcon, GlobeIcon, ShieldCheckIcon, SparkleIcon } from "./Icons";
import "./service-directory.css";

const services = [
  {
    id: "business-websites",
    slug: "business-website-development",
    title: "Business websites",
    detail:
      "Show software buyers your supported integrations and give them a clear way to ask a technical question.",
    action: "Explore website development",
  },
  {
    id: "workflow-automation",
    slug: "workflow-automation",
    title: "Workflow automation",
    detail:
      "Use the service selected on an enquiry to route it to the right inbox. Leave incomplete requests with a named reviewer.",
    action: "Explore automation",
  },
  {
    id: "custom-ai-agents",
    slug: "custom-ai-agents",
    title: "Custom AI agents",
    detail:
      "Explore an assistant that extracts job details and drafts the next question for your team to approve.",
    action: "Explore AI workflows",
  },
  {
    id: "security-reviews",
    slug: "website-app-security-reviews",
    title: "Website and app security reviews",
    detail:
      "Discuss a scoped check of who can see or change customer records, followed by a prioritised list of fixes.",
    action: "Discuss review scope",
  },
];

function ServicePreview({ id }: { id: string }) {
  if (id === "business-websites") {
    return (
      <div className="card-preview software-site-preview" aria-hidden="true">
        <div className="preview-sheet">
          <span className="caption-4 preview-eyebrow">
            <GlobeIcon size={14} />
            <span>Business website</span>
          </span>
          <strong className="title-1">Catalogue and enquiry flow</strong>
          <span className="caption-4 preview-link">Inspect customer journey</span>
        </div>
      </div>
    );
  }

  if (id === "workflow-automation") {
    return (
      <div className="card-preview routing-preview" aria-hidden="true">
        <div className="routing-node caption-3">Repair enquiry</div>
        <ArrowRightIcon size={18} />
        <div className="routing-node is-destination caption-3">
          <GitBranchIcon size={14} />
          <span>Repairs inbox</span>
        </div>
      </div>
    );
  }

  if (id === "custom-ai-agents") {
    return (
      <div className="card-preview draft-preview" aria-hidden="true">
        <div className="preview-paper">
          <span className="caption-4 preview-eyebrow">
            <SparkleIcon size={14} />
            <span>Enquiry summary</span>
          </span>
          <strong className="title-3">Leaking kitchen tap</strong>
          <span className="caption-4">Preferred visit · Friday</span>
          <span className="caption-3 preview-tag">Ready for team review</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card-preview permissions-preview" aria-hidden="true">
      <div className="preview-paper">
        <span className="caption-4 preview-eyebrow">
          <ShieldCheckIcon size={14} />
          <span>Customer records</span>
        </span>
        <div className="perm-row caption-4">
          <span>Support team</span>
          <strong className="caption-3">View</strong>
        </div>
        <div className="perm-row caption-4">
          <span>Account owner</span>
          <strong className="caption-3">Edit</strong>
        </div>
      </div>
    </div>
  );
}

export default function ServiceDirectory({ heading = "h3" }: { heading?: "h2" | "h3" }) {
  const Heading = heading;
  return (
    <div className="directory">
      {services.map((service) => (
        <article id={service.id} key={service.id} tabIndex={-1} className="directory-card">
          <Link className="directory-link" href={`/services/${service.slug}`}>
            <ServicePreview id={service.id} />
            <div className="directory-copy">
              <Heading className="heading-4">{service.title}</Heading>
              <p className="body-3">{service.detail}</p>
              <span className="service-action button-sm">
                <span>{service.action}</span>
                <ArrowUpRightIcon size={16} />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
