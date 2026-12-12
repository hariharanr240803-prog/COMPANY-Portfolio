import Link from "next/link";
import { IssueDemo, RepairDemo } from "../../components/ConceptDemos";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { ArrowDownIcon, ArrowLeftIcon, ArrowUpRightIcon, DownloadSimpleIcon } from "../../components/Icons";
import { getPrimaryContactAction } from "../../lib/contact";
import { pageMetadata } from "../../lib/seo";
import "../studio-cover.css";
import "./work.css";

export const metadata = pageMetadata(
  "/work",
  "Selected work and interactive website concepts",
  "Explore two interactive website concepts. Triage a software issue and try a home repair quote request for a United States service business."
);

export default function WorkPage() {
  const primaryAction = getPrimaryContactAction();

  return (
    <div className="work-book">
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <div className="book-cover studio-cover">
          <div className="wrap book-cover-inner">
            <Link href="/#work" className="book-back button-sm">
              <ArrowLeftIcon size={16} />
              <span>Portfolio home</span>
            </Link>
            <h1 className="heading-1">Selected work</h1>
            <div className="cover-bottom">
              <p className="title-2">
                Explore two working concepts running locally in your browser. Triage a sample
                software issue or test a repair quote request to inspect how each interface
                works.
              </p>
              <nav className="cover-jump-nav" aria-label="Jump to a concept">
                <a className="cover-jump-link button-sm" href="#patchdesk">
                  <span>Patchdesk</span>
                  <ArrowDownIcon size={16} />
                </a>
                <a className="cover-jump-link button-sm" href="#hearth">
                  <span>Hearth Home Care</span>
                  <ArrowDownIcon size={16} />
                </a>
              </nav>
            </div>
          </div>
        </div>

        <section id="patchdesk" className="study wrap" aria-labelledby="patchdesk-title">
          <div className="study-intro">
            <p className="sample-label caption-3">Concept project · India</p>
            <h2 id="patchdesk-title" className="heading-2">
              Patchdesk
            </h2>
            <p className="body-3">
              Choose a sample issue, inspect the reported steps and route it directly to the
              engineering queue.
            </p>
          </div>
          <IssueDemo />
          <div className="study-note">
            <h3 className="heading-5">What the engineer receives</h3>
            <p className="body-3">
              Each handoff keeps the reproduction steps, expected result and observed
              behaviour together under one issue ID. Switch between reports to see which ones
              have already moved out of support.
            </p>
          </div>
        </section>

        <section id="hearth" className="hearth-study" aria-labelledby="hearth-title">
          <div className="study wrap">
            <div className="study-intro">
              <p className="sample-label caption-3">Concept project · United States</p>
              <h2 id="hearth-title" className="heading-2">
                Hearth Home Care
              </h2>
              <p className="body-3">
                A repair desk needs a job type and a service ZIP code before it can dispatch
                anyone. Enter a sample ZIP code to preview what the dispatcher receives.
              </p>
            </div>
            <RepairDemo />
            <div className="study-note">
              <h3 className="heading-5">Why the form starts small</h3>
              <p className="body-3">
                Repair category and ZIP code let a dispatcher check coverage immediately. A
                clear summary lets the homeowner spot a typo before anyone quotes pricing or
                arranges a visit.
              </p>
            </div>
          </div>
        </section>

        <div className="book-close wrap">
          <h2 className="heading-2">What should your customers be able to do?</h2>
          <div className="book-close-actions">
            <a
              className="btn-primary button-md"
              href={primaryAction.href}
              download={primaryAction.download || undefined}
              target={primaryAction.external ? "_blank" : undefined}
              rel={primaryAction.external ? "noopener noreferrer" : undefined}
            >
              {primaryAction.kind === "brief" ? (
                <DownloadSimpleIcon size={18} />
              ) : (
                <ArrowUpRightIcon size={18} />
              )}
              <span>{primaryAction.label}</span>
            </a>
            <Link className="btn-secondary button-md" href="/#contact">
              <span>Prepare brief online</span>
              <ArrowUpRightIcon size={18} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
