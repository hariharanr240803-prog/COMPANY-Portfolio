import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { company } from "../lib/company";
import { pageMetadata } from "../lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata("/", "Business Websites & Workflow Automation | " + company.name,
    "A four-person software studio building mobile-friendly business websites and scoping workflow automation, custom AI agents and defensive security reviews."),
  title: { default: "Business Websites & Workflow Automation | " + company.name, template: "%s | " + company.name },
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body>{children}</body>
    </html>
  );
}
