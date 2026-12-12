import "./service-directory.css";

const services = [
  { id: "business-websites", slug: "business-website-development", title: "Business websites", detail: "Show software buyers your supported integrations and give them a way to ask a technical question.", action: "Explore website development" },
  { id: "workflow-automation", slug: "workflow-automation", title: "Workflow automation", detail: "Use the service selected on an enquiry to send it to the right inbox. Leave incomplete requests with a named reviewer.", action: "Explore automation" },
  { id: "custom-ai-agents", slug: "custom-ai-agents", title: "Custom AI agents", detail: "Explore an assistant that extracts the job details and drafts the next question for your team to approve.", action: "Explore AI workflows" },
  { id: "security-reviews", slug: "website-app-security-reviews", title: "Website & app security reviews", detail: "Discuss a scoped check of who can see or change customer records, followed by a prioritised list of fixes.", action: "Discuss review scope" },
];

function SoftwareSitePreview() {
  return <div className="card-preview software-site-preview" data-reveal aria-hidden="true"><div><small>Software studio / Services</small><strong>Custom business software</strong><span>Discuss an integration ↗</span></div></div>;
}

function ServicePreview({ id }: { id: string }) {
  if (id === "business-websites") return <SoftwareSitePreview/>;
  if (id === "workflow-automation") return <div className="card-preview routing" aria-hidden="true">
    <span>Repair enquiry</span><i>→</i><strong>Repairs inbox</strong>
  </div>;
  if (id === "custom-ai-agents") return <div className="card-preview draft-paper" aria-hidden="true"><div><small>Enquiry summary</small><b>Leaking kitchen tap</b><span>Preferred visit · Friday</span><em>Ready for team review</em></div></div>;
  return <div className="card-preview permissions" aria-hidden="true"><div><small>Customer records</small><span>Support team <b>View</b></span><span>Account owner <b>Edit</b></span></div></div>;
}

const offers = [
  { title: "Help buyers scope an integration", detail: "Show supported systems and let a prospect describe the software they need to connect.", href: "#work", action: "See the concept websites" },
  { title: "Route each enquiry to its owner", detail: "Replace manual forwarding with rules that send repair requests to the repairs inbox and exceptions to a reviewer.", href: "#workflow", action: "Follow an enquiry" },
  { title: "Give your team a first draft", detail: "For long customer messages, we can explore an assistant that prepares a summary and reply for a person to approve.", href: "#workflow", action: "See the review step" },
  { title: "Know which fixes come first", detail: "If access permissions are a concern, discuss a scoped review with a prioritised list of findings and recommended fixes.", href: "#contact", action: "Discuss a review" },
];

function HomepagePreview({ id }: { id: string }) {
  if (id === "business-websites") return <SoftwareSitePreview/>;
  if (id === "workflow-automation") return <div className="card-preview routing-card" data-reveal aria-hidden="true"><div><small>Enquiry form</small><b>Repair request</b></div><i>→</i><div><small>Destination</small><b>Repairs inbox</b></div></div>;
  if (id === "custom-ai-agents") return <div className="card-preview agent-card" data-reveal aria-hidden="true"><div><small>Concept · Team review</small><b>Leaking kitchen tap</b><span>Draft reply</span><p>Could you share a photo of the tap?</p></div></div>;
  return <div className="card-preview review-card" data-reveal aria-hidden="true"><div><small>Illustrative review</small><p><b>High</b> Remove dormant admin access</p><p><b>Next</b> Document who approves access</p></div></div>;
}

export default function ServiceDirectory({ heading = "h3", homepage = false }: { heading?: "h2" | "h3"; homepage?: boolean }) {
  const Heading = heading;
  return <div className="directory">{services.map((service, index) => {
    const offer = offers[index];
    return <article id={service.id} key={service.id} tabIndex={-1}>
      <a className="directory-link" href={homepage ? offer.href : "/services/" + service.slug}>
        {homepage ? <HomepagePreview id={service.id}/> : <ServicePreview id={service.id}/>}
        <div className="directory-copy">
          {homepage && <small className="service-kind">{service.title}</small>}
          <Heading>{homepage ? offer.title : service.title}</Heading><p>{homepage ? offer.detail : service.detail}</p>
          <span className="service-action">{homepage ? offer.action : service.action} <i aria-hidden>{homepage ? "↓" : "↗"}</i></span>
        </div>
      </a>
    </article>;
  })}</div>;
}
