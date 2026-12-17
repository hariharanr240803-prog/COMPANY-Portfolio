import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { PageIntro } from "../../components/PageIntro";
import { getContactChannels } from "../../lib/contact";
import { pageMetadata } from "../../lib/seo";
const description =
  "How the website handles project briefs, sample demonstrations and requests for its pages.";
export const metadata = pageMetadata("/privacy", "Privacy Policy", description);
export default function PrivacyPage() {
  const { email } = getContactChannels();
  return (
    <>
      <a href="#main" className="skip button-sm">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="wrap company-main">
        <PageIntro
          label="Website information"
          title="Privacy Policy"
          description={description}
        />
        <div className="article-body">
          <section>
            <h2>Interactive demonstrations</h2>
            <p>
              The prototypes use sample records and local browser state.
              Questions and example enquiries are processed in the page. Leaving
              or reloading the page resets the demonstration.
            </p>
          </section>
          <section>
            <h2>Project briefs</h2>
            <p>
              The brief builder formats the name, email, business details,
              budget, timeline and description you enter in your browser.
              Downloading creates a file on your device. Copying puts the text
              on your clipboard. Choosing Submit enquiry sends these details to
              our server, where we store them to review your project and
              respond to you.
            </p>
          </section>
          <section>
            <h2>Sharing a brief</h2>
            <p>
              Where a company email or WhatsApp channel is configured, choosing
              that action passes your brief to the selected app. Its provider
              may process the text when the app opens. You decide whether to
              send the message there.
            </p>
          </section>
          <section>
            <h2>Website requests</h2>
            <p>
              The site does not add advertising cookies or analytics scripts.
              The hosting provider may process technical request information,
              such as IP addresses and requested paths, to deliver the website.
            </p>
          </section>
          {email && (
            <section>
              <h2>Privacy contact</h2>
              <p>
                Contact{" "}
                <a className="inline-action" href={"mailto:" + email}>
                  {email}
                </a>{" "}
                about how your information is handled.
              </p>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
