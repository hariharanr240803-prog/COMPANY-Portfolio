import Link from "next/link";
import Header from "../components/Header";
import IndustryShowcase from "../components/IndustryShowcase";
import Footer from "../components/Footer";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ShieldCheckIcon,
} from "../components/Icons";
import WorkflowPreview from "../components/WorkflowPreview";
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
        <section className="business-hero" aria-labelledby="hero-title">
          <div className="business-copy">
            <p className="business-eyebrow">
              Software development　•　AI　•　Automation
            </p>
            <h1 id="hero-title">
              Make your
              <br />
              business
              <br />
              <em>work smarter.</em>
            </h1>
            <p className="business-lead">
              We build thoughtful websites, practical AI assistants and custom
              software that take busywork off your plate.
            </p>
            <div className="business-actions">
              <Link className="btn-primary" href="#contact">
                Discuss your project <ArrowUpRightIcon />
              </Link>
              <Link href="/work">
                Explore our work <ArrowRightIcon />
              </Link>
            </div>
            <ul className="business-principles">
              <li>
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path d="m8 9-7 7 7 7m16-14 7 7-7 7M20 5l-8 22" />
                </svg>
                Custom-built solutions
              </li>
              <li>
                <ShieldCheckIcon />
                Clear communication
              </li>
              <li>
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M19 2 5 19h10l-2 11 14-18H17z" />
                </svg>
                Built for real businesses
              </li>
            </ul>
          </div>
          <WorkflowPreview />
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
        <section className="wrap band" id="work">
          <SectionIntro
            label="Featured projects"
            title="Selected work and digital experiences."
            text="Explore the design decisions behind our working concepts."
          />
          <ProjectGallery featured />
          <Link className="inline-action section-end" href="/work">
            View all projects <ArrowRightIcon size={16} />
          </Link>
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
              label="Why choose us"
              title="Technology built around your business."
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
            label="Start a project"
            title="Have an idea? Let's build something useful."
            text="Tell us about your business and what you want to achieve. Your brief is a starting point for exploring the right digital solution."
          />
          <BriefBuilder />
        </section>
      </main>
      <Footer />
    </>
  );
}
