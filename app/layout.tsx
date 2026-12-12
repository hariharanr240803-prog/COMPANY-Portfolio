import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { company } from "../lib/company";
import { pageMetadata, parsedSiteUrl } from "../lib/seo";
import "./globals.css";

const defaultTitle = `Business websites and workflow automation | ${company.name}`;
const defaultDescription =
  "A software studio of four building responsive business websites and scoping workflow automation, custom AI agents and security reviews.";

export const metadata: Metadata = {
  ...(parsedSiteUrl ? { metadataBase: parsedSiteUrl } : {}),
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
    <html lang="en" className={GeistSans.variable}>
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
