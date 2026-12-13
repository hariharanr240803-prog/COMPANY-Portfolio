import type { ReactNode } from "react";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
export const dynamicParams = false;
export default function ReadingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header />
      <main className="wrap company-main" id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
