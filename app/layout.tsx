import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import { company } from "../lib/company";
import { pageMetadata, parsedSiteUrl } from "../lib/seo";
import "./globals.css";
import "./company.css";
import "./refinement.css";
import "./motion.css";
import "./title-background.css";
import { PageReveals } from "../components/RevealSection";

const defaultTitle = `Software development, AI and automation | ${company.name}`;
const defaultDescription =
  "Custom software, AI assistants, workflow automation and business websites for small businesses and growing companies.";

export const metadata: Metadata = {
  metadataBase: parsedSiteUrl ?? new URL("http://localhost:3000"),
  ...pageMetadata("/", defaultTitle, defaultDescription),
  title: {
    default: defaultTitle,
    template: `%s | ${company.name}`,
  },
};

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <PageReveals />
      </body>
    </html>
  );
}
