import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { PageIntro } from "../../components/PageIntro";
import { pageMetadata } from "../../lib/seo";
const description =
  "Using the demonstrations, preparing a project brief and agreeing a project scope.";
export const metadata = pageMetadata(
  "/terms",
  "Terms and Conditions",
  description,
);
export default function TermsPage() {
  return (
    <>
      <a href="#main" className="skip button-sm">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="wrap company-main">
        <PageIntro
          label="Website information"
          title="Terms and Conditions"
          description={description}
        />
        <div className="article-body">
          <section>
            <h2>Concept demonstrations</h2>
            <p>
              Case studies labelled as concepts illustrate sample interfaces and
              workflows. Their records, replies, permissions and booking
              previews are illustrative. Preparing a sample enquiry does not
              reserve a service or contact a customer.
            </p>
          </section>
          <section>
            <h2>Project scope and handover</h2>
            <p>
              A brief starts a discussion. Deliverables, fees, timeline,
              ownership, third-party licences, handover and support are agreed
              separately in writing before work begins.
            </p>
          </section>
          <section>
            <h2>Defensive security work</h2>
            <p>
              Assessment requires written authorisation from the system owner
              and a defined scope. Keep passwords, access tokens and
              confidential records out of demonstration fields and initial
              briefs.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
