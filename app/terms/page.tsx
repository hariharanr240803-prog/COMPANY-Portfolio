import Link from "next/link";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { ArrowLeftIcon } from "../../components/Icons";
import { company } from "../../lib/company";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(
  "/terms",
  "Terms of use",
  `Terms of use and concept demonstration disclaimers for ${company.name}.`
);

export default function TermsPage() {
  const contactText = company.email.trim() || "[Contact email to be added before launch]";

  return (
    <>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="wrap section">
        <article style={{ maxWidth: 680, display: "grid", gap: "var(--space-400)" }}>
          <div>
            <Link className="text-link button-sm" href="/">
              <ArrowLeftIcon size={16} />
              <span>Back to homepage</span>
            </Link>
            <h1 className="heading-2" style={{ marginTop: "var(--space-200)" }}>
              Terms of use
            </h1>
            <p className="caption-2" style={{ marginTop: "var(--space-100)", color: "var(--color-text-muted)" }}>
              Status: Launch placeholder ready for final review by {company.name}.
            </p>
          </div>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Website purpose and concept demonstrations</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              Content on this website is provided by {company.name} for general informational
              purposes. Interactive demonstrations labeled Oak &amp; Form, Hearth Home Care
              and Patchdesk are illustrative concept interfaces using sample names, prices,
              issue records and workflows.
            </p>
          </section>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Project scope and deliverables</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              Viewing this website or downloading a project brief does not form a client
              contract. Every engagement begins with an agreed written scope covering
              responsibilities, timeline, deliverables and access handover.
            </p>
          </section>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Security review briefs</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              Never send passwords, API keys or private credentials in an initial project
              brief. Defensive security reviews are scoped only after written authorization
              from the system owner.
            </p>
          </section>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Contact and governing law</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              Questions about these terms may be sent to {contactText}. Governing
              jurisdiction: [Jurisdiction placeholder].
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
