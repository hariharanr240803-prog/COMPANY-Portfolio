import Header, { Brand } from "../../components/Header";
import { IssueDemo, RepairDemo } from "../../components/ConceptDemos";
import { pageMetadata } from "../../lib/seo";
import "./work.css";
import "../studio-cover.css";

export const metadata = pageMetadata("/work", "Selected Work — Website Design Concepts", "Explore two interactive website concepts. Triage a software issue and try a home repair quote request for a US service business.");

export default function WorkPage() {
  return <div className="work-book">
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <div className="book-cover studio-cover"><div className="wrap">
        <a href="/#work" className="book-back">← Portfolio home</a>
        <h1>Selected work</h1>
        <div className="cover-bottom"><p>Explore two working concepts. Triage a software bug or walk through a repair request to see how each design works.</p>
          <nav aria-label="Jump to a concept"><a href="#patchdesk">Patchdesk ↓</a><a href="#hearth">Hearth Home Care ↓</a></nav>
        </div>
      </div></div>
      <section id="patchdesk" className="study wrap" aria-labelledby="patchdesk-title">
        <div className="study-intro"><p className="sample-label">Concept Project · India</p><h2 id="patchdesk-title">Patchdesk</h2>
          <p>Choose a sample issue, review the reported behaviour, and send it to the engineering queue.</p></div>
        <IssueDemo/>
        <div className="study-note"><h3>What the engineer receives</h3><p>Each handoff keeps the steps, expected result and observed behaviour together under one issue ID. Switch between reports to check which ones have already been triaged.</p></div>
      </section>
      <section id="hearth" className="hearth-study" aria-labelledby="hearth-title"><div className="study wrap">
        <div className="study-intro"><p className="sample-label">Concept Project · United States</p><h2 id="hearth-title">Hearth Home Care</h2>
          <p>A repair desk needs a job type and a location before it can help. Try a sample ZIP code to preview what the dispatcher would receive. Both demos run locally in your browser.</p></div>
        <RepairDemo/>
        <div className="study-note"><h3>Why the form starts small</h3><p>Service type and ZIP code help a dispatcher decide who should handle the request. A short summary lets the homeowner catch an error before anyone discusses price or books a visit.</p></div>
      </div></section>
      <div className="book-close wrap"><h2>What should your customers be able to do?</h2><a className="primary" href="/#contact">Discuss your project ↗</a></div>
    </main>
    <footer className="wrap"><Brand/><nav aria-label="Footer navigation"><a href="/services">Services</a><a href="/insights">Insights</a><a href="/#contact">Contact</a></nav></footer>
  </div>;
}
