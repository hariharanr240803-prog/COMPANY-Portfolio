import Image from "next/image";
import Header, { Brand } from "../components/Header";
import { company } from "../lib/company";
import { pageMetadata } from "../lib/seo";
import interior from "../public/images/living-room.jpg";
import { RepairDemo } from "../components/ConceptDemos";
import { CatalogueFlow } from "../components/HomepageDemos";
import "./homepage.css";

export const metadata = pageMetadata("/", "Business Websites, Workflow Automation & Custom Software", "A four-person studio for business websites and custom software. Explore two website concepts and discuss workflow automation, AI integrations or a scoped security review.");

const services = [
  ["Business Website Development", "If buyers call for prices and specifications, we can build a searchable catalogue with an enquiry link on each product."],
  ["Workflow Automation", "If staff forward requests by hand, we can scope a rule that sends sales enquiries to your CRM and repairs to the service inbox."],
  ["Custom AI Agents", "If long messages take time to read, we can explore an assistant that summarises the request and drafts a reply for a person to approve."],
  ["Website & App Security Reviews", "If permissions are unclear, discuss a scoped defensive review of access controls, configuration or code, with prioritised findings and recommended fixes."]
];
const audiences = [
  ["Retailers", "A shopper planning a showroom visit can shortlist pieces that fit their room and budget."],
  ["Home-service businesses", "A dispatcher can check the service area and job type before arranging a visit."],
  ["Small operations teams", "An order coordinator can see which requests are missing a reference, without checking every email again."]
];
const steps = [
  ["Agree on the brief","We review your examples and confirm scope, responsibilities and timeline in writing."],
  ["Review a working version","Open a private preview on your phone or desktop. Leave feedback against the actual page or workflow."],
  ["Test the key flows","Check a complete customer journey together, including missing inputs, mobile use and the handoff to your team."],
  ["Hand over the software","Once approved, receive the agreed code, access and documentation, including instructions for routine updates."]
];
const faq = [
  ["Can we work together remotely?","Yes. We agree on a contact person, keep decisions in writing and share previews you can review in your time zone."],
  ["What should we prepare?","Tell us who will use the site, what they need to do and any dates that matter. An existing page or anonymised example helps us understand the task."],
  ["Which tasks can be automated?","A repeatable task with a clear trigger is a good starting point. We map the exceptions and decide together when a person should step in."],
  ["What does handover include?","We list the deliverables before building. They can include source files, account access, a walkthrough and a guide for routine changes."]
];

export default function Home() {
  const products = company.products.filter(p => p.name.trim() && p.audience.trim() && p.status.trim());
  return <>
    <a className="skip" href="#main">Skip to content</a><Header homepage/>
    <main className="studio-home" id="main" tabIndex={-1}>
      <section className="opening wrap"><div><h1>Websites and software that fit the way you work</h1>
        <p>We build business websites and explore workflow automation and custom AI integrations with the teams who will use them.</p>
        <div className="actions"><a className="primary" href="#contact">Discuss your project ↗</a><a className="text-link" href="#work">View selected work ↓</a></div></div>
        <figure className="catalogue-feature"><div className="catalogue-cover">
          <div className="collection-nav"><b>Oak &amp; Form</b><small>Furniture catalogue</small></div>
          <div className="collection-page"><Image src={interior} alt="A furnished living room illustrating the living collection" preload sizes="(max-width:720px) 90vw, 50vw"/>
            <div className="collection-caption"><small>Living collection</small><strong>Pieces for everyday living.</strong><a href="#work">Browse the collection <span aria-hidden="true">↘</span></a></div></div>
        </div><figcaption><b>Oak &amp; Form</b><span>Concept Project · Retail catalogue</span></figcaption></figure>
      </section>
      <section id="services" tabIndex={-1} className="studio-services"><div className="wrap section">
        <h2>What we build</h2>
        <div className="services-ledger">{services.map(([title,detail])=><article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
      </div></section>
      <section id="work" tabIndex={-1} className="wrap section"><div className="work-intro"><h2>Selected work</h2><p>Explore two working concepts. Choose a product or walk through a quote request using sample details.</p></div>
        <div className="software-studies">
          <article><div><p className="credit">Concept Project · India</p><h3>Oak &amp; Form</h3><p>A retailer needs to answer product questions before a showroom visit. Browse the pieces by name and price, then preview an enquiry about your selection.</p></div><CatalogueFlow/></article>
          <article><div><p className="credit">Concept Project · United States</p><h3>Hearth Home Care</h3><p>A repair team needs enough detail to decide who should handle a job. Select a repair type, add a sample ZIP code, and check the request summary.</p></div><RepairDemo/></article>
        </div><aside className="workflow-note" id="workflow"><div><p className="credit">Illustrative workflow concept</p><h3>From enquiry to reply</h3></div><ol><li>Enquiry received</li><li>AI prepares a summary and draft reply</li><li>Team reviews</li></ol></aside></section>
      <section className="wrap section split audience-notes"><h2>Who we help</h2><dl className="audiences">{audiences.map(([name,example])=><div key={name}><dt>{name}</dt><dd>{example}</dd></div>)}</dl></section>
      <section className="process"><div className="wrap section"><h2>How we work</h2><p className="section-intro">Before we meet, bring one example of today’s process, the change you want, and any dates that matter. We agree on milestones in writing and share a working preview for feedback in your time zone.</p><ol>{steps.map(([name,desc],i)=><li key={name}><small>0{i+1}</small><h3>{name}</h3><p>{desc}</p></li>)}</ol></div></section>
      <section id="about" tabIndex={-1} className="wrap section split"><div><h2>About the team</h2></div><div><p className="about-copy">We’re a four-person software team welcoming projects from India, the US and beyond. You work directly with the people who design your site, connect your tools and walk you through the finished work.</p>{company.members.map(member=><div key={member.name}>{member.photo && <img src={member.photo} width="56" alt=""/>} {member.name}</div>)}</div></section>
      {products.length>0 && <section className="wrap section split"><h2>Our Products</h2><div>{products.map(p=><article key={p.name}><h3>{p.name}</h3><p>For {p.audience}</p><small>Stage: {p.status}</small></article>)}</div></section>}
      <section className="faq"><div className="wrap section split"><h2>Client questions</h2><div>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
      <section className="contact" id="contact" tabIndex={-1}><div className="wrap section split"><h2>Tell us what you want to build</h2><div><p>Share a short brief with your business type, country or time zone, and what a customer or teammate should be able to do.</p><blockquote className="brief-example">“We run a repair service in Texas. Customers email photos, but we usually have to call back for their ZIP code and job details. Could our website collect those first?”</blockquote><div className="contact-options">
        {company.email && <a className="primary" href={"mailto:"+company.email}>{company.email} ↗</a>}
        {company.whatsapp && <a className="text-link" href={"https://wa.me/"+company.whatsapp}>WhatsApp ↗</a>}
        {!company.email && !company.whatsapp && <><a className="brief-link" href="/project-brief.txt" download>Download the project brief ↓</a><small>Business contact details will be added before launch.</small></>}
      </div></div></div></section>
    </main><footer className="wrap"><Brand/><nav aria-label="Footer navigation">{["Services","Work","About","Contact"].map(name=><a href={"#"+name.toLowerCase()} key={name}>{name}</a>)}</nav></footer>
  </>;
}
