import Link from "next/link";
import Header from "../components/Header";
import IndustryShowcase from "../components/IndustryShowcase";
import Footer from "../components/Footer";
import { ArrowRightIcon, ArrowUpRightIcon } from "../components/Icons";
import PreviewStrip from "../components/PreviewStrip";
import ServicesShowcase from "../components/ServicesShowcase";
import HomepageDemos from "../components/HomepageDemos";
import ProjectGallery from "../components/ProjectGallery";
import BriefBuilder from "../components/BriefBuilder";
import {
  FaqList,
  ProcessList,
  SectionIntro,
  TechnologyList,
  Testimonials,
} from "../components/BusinessSections";
import { principles } from "../lib/business";
import { pageMetadata } from "../lib/seo";
import "./homepage.css";
import TaglineReveal from "../components/TaglineReveal";

export const metadata = pageMetadata(
  "/",
  "Software development, AI agents and workflow automation",
  "Practical software for small businesses. Explore AI automation, custom assistants, business websites and tailored web applications through working demonstrations.",
);

export default function Home() {
  return (
    <>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header homepage />
      <main id="main" tabIndex={-1}>
        <section className="studio-hero" aria-labelledby="hero-title">
          <h1 id="hero-title">
            Software that moves{" "}<br />work <em>forward.</em>
          </h1>
          <PreviewStrip />
          <p>We build websites, web applications and <span>AI-assisted</span> workflows for small businesses.</p>
          <div className="studio-actions">
            <Link className="studio-primary" href="#contact">
              Discuss your project <ArrowUpRightIcon size={19} />
            </Link>
            <Link href="/work">Explore our work <ArrowRightIcon size={18} /></Link>
          </div>
        </section>
        <section className="wrap band" id="work">
          <header className="studio-heading">
            <h2>Selected work<em>.</em></h2>
            <Link href="/work">View all projects <ArrowUpRightIcon size={18} /></Link>
          </header>
          <ProjectGallery featured />
        </section>
        <ServicesShowcase />
        <section className="dark-band" id="solutions">
          <div className="wrap band">
            <SectionIntro
              label="Solutions in action"
              title="See what technology can do for your business."
              text="Choose a local prototype and try a task with sample data."
            />
            <HomepageDemos />
          </div>
        </section>
        <IndustryShowcase />
        <section className="wrap band technology-section" id="technology">
          <SectionIntro
            label="Technology stack"
            title="Built with the right technologies."
            text="We choose technologies based on your project requirements, prioritising performance, scalability, maintainability and security."
          />
          <TechnologyList />
        </section>
        <section className="warm-band">
          <div className="wrap band">
            <SectionIntro
              label="How we work"
              title="A clear process from idea to launch."
            />
            <ProcessList />
          </div>
        </section>
        <TaglineReveal />
        <section className="wrap band editorial-split" id="about">
          <div>
            <SectionIntro
              label="Our team"
              title="Technology built around your business."
              text="We’re a four-person software team working with small businesses in India and abroad."
            />
            <Link className="inline-action" href="/about">
              About the company <ArrowRightIcon size={16} />
            </Link>
          </div>
          <div className="principles">
            {principles.map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>
        <Testimonials />
        <section className="soft-band">
          <div className="wrap band editorial-split">
            <SectionIntro label="FAQ" title="Before we start." />
            <FaqList />
          </div>
        </section>
        <section className="wrap band editorial-split" id="contact">
          <SectionIntro
            label="Prepare your project brief"
            title="Tell us what you want to build"
            text="Tell us about your business and what you want to achieve. Your brief is a starting point for exploring the right digital solution."
          />
          <BriefBuilder />
        </section>
      </main>
      <Footer />
    </>
  );
}
