import { sectionNames } from "../../lib/launch-content";
import type { ReactNode } from "react";
import Header, { Brand } from "../../components/Header";
import "./reading.css";
import "../studio-cover.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return sectionNames.map((section) => ({ section }));
}

export default function ReadingLayout({ children }: { children: ReactNode }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1} className="wrap section reading">{children}</main>
    <footer className="wrap">
      <Brand />
      <nav aria-label="Footer navigation">
        <a href="/services">Services</a><a href="/insights">Insights</a><a href="/#contact">Contact</a>
      </nav>
    </footer>
  </>;
}
