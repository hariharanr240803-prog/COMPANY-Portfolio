import Link from "next/link";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { ArrowLeftIcon, ArrowUpRightIcon } from "../components/Icons";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata(
  "/404",
  "Page not found",
  "The page you requested could not be found."
);

export default function NotFound() {
  return (
    <>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="wrap section">
        <div
          style={{
            maxWidth: 680,
            paddingBlock: "var(--space-600)",
            display: "grid",
            gap: "var(--space-300)",
          }}
        >
          <p className="eyebrow caption-3">Error 404</p>
          <h1 className="heading-1">This page could not be found</h1>
          <p className="body-3" style={{ color: "var(--color-text-secondary)" }}>
            The link may have changed or the page is no longer available. Return to the
            homepage or explore our services, working concepts and practical guides.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-200)" }}>
            <Link className="btn-primary button-md" href="/">
              <ArrowLeftIcon size={18} />
              <span>Return to homepage</span>
            </Link>
            <Link className="btn-secondary button-md" href="/services">
              <span>View services</span>
              <ArrowUpRightIcon size={18} />
            </Link>
            <Link className="btn-ghost button-md" href="/work">
              <span>Explore concepts</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
