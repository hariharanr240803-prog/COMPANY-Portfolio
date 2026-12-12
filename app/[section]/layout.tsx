import type { ReactNode } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { sectionNames } from "../../lib/launch-content";
import "../studio-cover.css";
import "./reading.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return sectionNames.map((section) => ({ section }));
}

export default function ReadingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="wrap section reading">
        {children}
      </main>
      <Footer />
    </>
  );
}
