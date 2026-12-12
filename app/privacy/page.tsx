import Link from "next/link";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { ArrowLeftIcon } from "../../components/Icons";
import { company } from "../../lib/company";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy policy",
  `Privacy information for ${company.name}, including how project briefs and browser demonstrations operate.`
);

export default function PrivacyPage() {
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
              Privacy policy
            </h1>
            <p className="caption-2" style={{ marginTop: "var(--space-100)", color: "var(--color-text-muted)" }}>
              Status: Launch placeholder ready for final legal review by {company.name}.
            </p>
          </div>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Information handled on this website</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              This website presents studio services, practical guides and interactive concept
              demonstrations. The concept previews for Oak &amp; Form, Hearth Home Care and
              Patchdesk run locally in your browser using sample inputs and do not transmit
              data to a server or third party.
            </p>
          </section>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Project brief preparation</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              When you fill in the project brief builder on the contact section, your notes
              are formatted locally in your browser so you can download a text file or copy
              them into your own email message. No form entries are stored on this website.
            </p>
          </section>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Cookies and analytics</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              This portfolio site does not set advertising cookies or third party tracking
              scripts. Standard server hosting logs may record technical request data when
              deployed in production under [Hosting provider placeholder].
            </p>
          </section>

          <section style={{ display: "grid", gap: "var(--space-100)" }}>
            <h2 className="heading-5">Privacy contact</h2>
            <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
              For questions about privacy or data handling once published, contact{" "}
              {company.name} at {contactText} in [Jurisdiction placeholder].
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
