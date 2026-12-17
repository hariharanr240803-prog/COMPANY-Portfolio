import Image from "next/image";
import { projects } from "../lib/projects";
import { ArrowUpRightIcon, CheckIcon, EnvelopeSimpleIcon, GitBranchIcon, ShieldCheckIcon, SparkleIcon } from "./Icons";
import "./preview-strip.css";

function Screenshot({ slug }: { slug: string }) {
  const project = projects.find(item => item.slug === slug)!;
  return <Image src={project.screenshot} alt="" width={840} height={520} sizes="360px" loading="eager" />;
}

// These illustrations use the same tasks as the interactive projects below.
function Reel() {
  return (
    <div className="reel">
      <div className="scene policy">
        <div className="policy-card">
          <ShieldCheckIcon size={30} /><b>Access policy</b>
          <small>Reviewer</small>
          <span>View record <CheckIcon /></span>
          <span>Add notes <CheckIcon /></span>
          <span>Approve export <i>—</i></span>
        </div>
      </div>
      <div className="scene routing">
        <div className="route-flow">
          <span><EnvelopeSimpleIcon />New enquiry</span>
          <span><GitBranchIcon />Route to bookings</span>
          <span><CheckIcon />Draft prepared</span>
        </div>
      </div>
      <div className="scene workshop">
        <div className="site-screen">
          <small>✳ Learning studio <ArrowUpRightIcon /></small>
          <b>Make room for<br/>better work.</b>
          <div><Image src="/images/studio-work.jpg" alt="" fill sizes="260px" /></div>
          <span>Group workshops <ArrowUpRightIcon /></span>
        </div>
      </div>
      <div className="scene support">
        <div className="phone">
          <small>9:41 <i /> ▴  ▰</small>
          <SparkleIcon />
          <b>Support desk</b>
          <span>When are you open?</span>
          <p>Monday to Friday,<br/>9 am to 5 pm.</p>
          <div>Ask a question <ArrowUpRightIcon /></div>
        </div>
      </div>
      <div className="scene operations">
        <div className="board-screen">
          <small>● &nbsp; ● &nbsp; ●</small>
          <Screenshot slug="operations-board" />
          <span>In review <ArrowUpRightIcon /></span>
        </div>
      </div>
      <div className="scene documents">
        <div className="doc-screen">
          <small>§ 01 &nbsp; / &nbsp; Purchasing policy</small>
          <b>Who approves purchases?</b>
          <p>A team lead must approve a purchase before an order is placed.</p>
          <span>View source <ArrowUpRightIcon /></span>
        </div>
      </div>
      <div className="scene booking">
        <Screenshot slug="enquiry-flow" />
      </div>
    </div>
  );
}

export default function PreviewStrip() {
  return (
    <div className="preview-strip">
      <div className="reel-view" tabIndex={0} role="region"
        aria-label="Software previews. Scroll horizontally to explore.">
        <div aria-hidden="true" className="reel-track"><Reel /></div>
      </div>
    </div>
  );
}
