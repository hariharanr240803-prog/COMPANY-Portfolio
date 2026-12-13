import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, ChatCircleIcon, CheckIcon, EnvelopeSimpleIcon, GitBranchIcon, GlobeIcon, ShieldCheckIcon, SparkleIcon } from "./Icons";
import "./services-showcase.css";

const offerings = [
  { kind: "workflow", title: ["AI Workflow", "Automation"], description: "Connect the tools you already use and take repetitive admin off your team's daily list.", link: "/services/ai-automation", cta: "Explore AI Automation", Icon: GitBranchIcon },
  { kind: "agent", title: ["Custom AI", "Agents"], description: "Give customers and employees an assistant that can find answers and recognise when someone needs to step in.", link: "/services/ai-agents", cta: "Explore AI Agents", Icon: ChatCircleIcon },
  { kind: "website", title: ["Business Website", "Development"], description: "Create fast, modern websites that grow your business.", link: "/services/business-websites", cta: "Explore Websites", Icon: GlobeIcon },
  { kind: "security", title: ["Secure Website", "Development"], description: "Build secure, reliable websites with best-in-class protection.", link: "/services/secure-websites", cta: "Explore Security", Icon: ShieldCheckIcon },
  { kind: "software", title: ["Custom Software", "Development"], description: "Build tailored software to streamline your business.", link: "/services/custom-software", cta: "Explore Software", Icon: GitBranchIcon },
  { kind: "growth", title: ["Digital Solutions", "for Growth"], description: "Scale your business with smart, scalable technology.", link: "#solutions", cta: "Explore Solutions", Icon: SparkleIcon },
] as const;

function ServiceArt({ kind }: { kind: typeof offerings[number]["kind"] }) {
  switch (kind) {
    case "workflow":
      return <div className="svc-flow"><span><EnvelopeSimpleIcon />New enquiry</span><span><GitBranchIcon />Process request</span><span><CheckIcon />Send notification</span></div>;
    case "agent":
      return <div className="svc-assistant"><i className="svc-bubble left" /><i className="svc-bubble right" /><div className="svc-body" /><div className="svc-head"><i className="svc-visor" /></div></div>;
    case "website":
      return <div className="svc-laptop"><div className="svc-site"><small>Studio North</small><b>Spaces for living.</b></div></div>;
    case "security":
      return <div className="svc-shield"><svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor"><path d="M50 5C38 14 25 17 13 18v27c0 23 13 39 37 50 24-11 37-27 37-50V18C72 17 60 13 50 5Z" fill="#254d70" strokeWidth="3" /><path d="M39 47v-7a11 11 0 0 1 22 0v7" strokeWidth="4"/><rect x="33" y="45" width="34" height="27" rx="5" fill="currentColor"/><path d="M50 55v8" stroke="#234969" strokeWidth="4" strokeLinecap="round"/></svg></div>;
    case "software":
      return <div className="svc-editor"><small>●　●　●　　 workflow.ts</small><pre><b>export async function</b>{" handle(request) {\n    const enquiry = await parse(request);\n    await queue.assign(enquiry);\n    return { status: "}<em>&quot;received&quot;</em>{" };\n}"}</pre></div>;
    case "growth":
      return <div className="svc-bars">{[18, 34, 49, 72, 96].map(height => <i key={height} style={{ height: height + "%" }} />)}</div>;
  }
}

function ServiceCard({ item }: { item: typeof offerings[number] }) {
  const featured = item.kind === "workflow" || item.kind === "agent";
  return <article className={`svc-card svc-${item.kind} ${featured ? "svc-feature" : "svc-compact"}`}>
    <div className="svc-art" aria-hidden="true"><ServiceArt kind={item.kind} /></div>
    <div className="svc-copy">
      <span className="svc-icon"><item.Icon size={featured ? 30 : 25} /></span>
      <h3>{item.title[0]}<br />{item.title[1]}</h3>
      <p>{item.description}</p>
      <Link href={item.link}>{item.cta}<ArrowUpRightIcon size={17} /></Link>
    </div>
  </article>;
}

export default function ServicesShowcase() {
  return <section className="svc-showcase" id="services" aria-labelledby="svc-title">
    <div className="svc-inner">
      <header className="svc-header">
        <p className="svc-label">Our services</p>
        <h2 id="svc-title">Technology solutions for<br />real business <em>challenges.</em></h2>
        <p className="svc-lead">Whether you want to automate everyday operations, build a professional website or develop custom software, we help turn your requirements into practical digital solutions.</p>
        <Link className="btn-primary" href="/services">Explore all services <ArrowRightIcon /></Link>
      </header>
      <div className="svc-featured">{offerings.slice(0, 2).map(item => <ServiceCard item={item} key={item.kind} />)}</div>
      <div className="svc-supporting">{offerings.slice(2).map(item => <ServiceCard item={item} key={item.kind} />)}</div>
    </div>
  </section>;
}
