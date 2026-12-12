import Image from "next/image";
import Link from "next/link";
import BriefBuilder from "../components/BriefBuilder";
import { RepairDemo } from "../components/ConceptDemos";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { CatalogueFlow, WorkflowDemo } from "../components/HomepageDemos";
import {
  ArrowDownIcon,
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  CaretDownIcon,
  ChatCircleIcon,
  CheckIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GitBranchIcon,
  GlobeIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "../components/Icons";
import { RevealSection } from "../components/RevealSection";
import TaglineReveal from "../components/TaglineReveal";
import { company } from "../lib/company";
import { getContactChannels, getPrimaryContactAction } from "../lib/contact";
import { pageMetadata } from "../lib/seo";
import interior from "../public/images/living-room.jpg";
import "./homepage.css";

export const metadata = pageMetadata(
  "/",
  "Business websites, workflow automation and custom software",
  "A software studio of four building responsive business websites and custom software. Explore interactive concepts and discuss workflow automation, custom AI integrations or a scoped security review."
);

const services = [
  {
    id: "business-websites",
    slug: "business-website-development",
    title: "Business website development",
    detail:
      "When buyers call repeatedly for prices and specifications, we build a searchable product catalogue with clear enquiry links on every item.",
    icon: GlobeIcon,
  },
  {
    id: "workflow-automation",
    slug: "workflow-automation",
    title: "Workflow automation",
    detail:
      "When staff forward requests by hand, we scope rules that route sales enquiries to your CRM and send repair jobs straight to the service inbox.",
    icon: GitBranchIcon,
  },
  {
    id: "custom-ai-agents",
    slug: "custom-ai-agents",
    title: "Custom AI agents",
    detail:
      "When long customer messages slow down responses, we build an assistant that summarises key facts and drafts a reply for a teammate to approve.",
    icon: SparkleIcon,
  },
  {
    id: "security-reviews",
    slug: "website-app-security-reviews",
    title: "Website and app security reviews",
    detail:
      "When user permissions feel unclear, we conduct a scoped defensive review of access controls, configuration or code with prioritised fixes.",
    icon: ShieldCheckIcon,
  },
];

const audiences = [
  {
    name: "Retailers",
    example:
      "Showroom visitors can compare dimensions, materials and pricing online so they arrive ready to decide.",
  },
  {
    name: "Home service businesses",
    example:
      "Dispatchers receive the repair type and service ZIP code upfront before picking up the phone to book a visit.",
  },
  {
    name: "Small operations teams",
    example:
      "Coordinators see immediately which customer orders are missing a reference instead of reading every inbox thread twice.",
  },
];

const processSteps = [
  {
    title: "Agree on the brief",
    description:
      "We review your real examples and confirm scope, responsibilities and target dates in writing before building.",
  },
  {
    title: "Review a working version",
    description:
      "Test a private preview on your phone or desktop and leave feedback directly against the live page or workflow.",
  },
  {
    title: "Test the key flows",
    description:
      "Walk through complete customer journeys together, covering missing inputs, mobile layouts and handoffs to your team.",
  },
  {
    title: "Hand over the software",
    description:
      "Once approved, receive the agreed source files, account access and plain documentation for routine updates.",
  },
];

const faqItems = [
  {
    question: "Can we work together remotely across time zones?",
    answer:
      "Yes. We assign a clear point of contact, document every scope decision in writing and share live preview links you can test on your own schedule.",
  },
  {
    question: "What should we prepare before starting?",
    answer:
      "Share who will use the site or workflow, what they need to accomplish and any target dates. An existing link or anonymised customer message helps us scope accurately.",
  },
  {
    question: "Which tasks are good candidates for automation?",
    answer:
      "Repeatable workflows with a predictable trigger work best. We map edge cases early and define exactly when a request should wait for a person.",
  },
  {
    question: "How do you prevent AI drafts from making unsupported promises?",
    answer:
      "Every draft keeps the original message visible alongside the summary, flags missing details such as a ZIP code or photo, and requires team approval before sending.",
  },
  {
    question: "What technology stack do you build with?",
    answer:
      "We build responsive web interfaces with Next.js and TypeScript, and scope Python and PostgreSQL services when enquiry handling or persistent data is needed.",
  },
  {
    question: "What does a scoped security review cover?",
    answer:
      "After confirming authorised scope, we review access permissions, role boundaries, configuration or selected code, and deliver a prioritised findings list with recommended fixes.",
  },
  {
    question: "What is included at project handover?",
    answer:
      "We list all deliverables in writing before starting, including agreed source files, repository or account access, a walkthrough session and notes for routine changes.",
  },
];

function PrimaryActionIcon({ kind }: { kind: "email" | "whatsapp" | "brief" }) {
  if (kind === "email") return <EnvelopeSimpleIcon size={18} />;
  if (kind === "whatsapp") return <ChatCircleIcon size={18} />;
  return <DownloadSimpleIcon size={18} />;
}

export default function Home() {
  const products = company.products.filter(
    (p) => p.name.trim() && p.audience.trim() && p.status.trim()
  );
  const primaryAction = getPrimaryContactAction();
  const channels = getContactChannels();

  return (
    <>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header homepage />

      <main className="studio-home" id="main" tabIndex={-1}>
        {/* 1. Hero Section */}
        <section className="opening wrap" aria-labelledby="hero-title">
          <div className="opening-copy">
            <p className="eyebrow caption-3">Software studio · India, US and remote</p>
            <h1 id="hero-title" className="heading-1 hero-heading">
              <span className="hero-break">Websites and software</span>
              <span className="hero-break">that fit the way you work</span>
            </h1>
            <p className="title-2 hero-subhead">
              We build responsive business websites, connect enquiry forms to team workflows
              and scope custom AI assistants and security reviews for small teams.
            </p>
            <div className="hero-actions">
              <a
                className="btn-primary button-md"
                href={primaryAction.href}
                download={primaryAction.download || undefined}
                target={primaryAction.external ? "_blank" : undefined}
                rel={primaryAction.external ? "noopener noreferrer" : undefined}
              >
                <PrimaryActionIcon kind={primaryAction.kind} />
                <span>{primaryAction.label}</span>
              </a>
              <a className="btn-secondary button-md" href="#work">
                <span>View selected work</span>
                <ArrowDownIcon size={18} />
              </a>
            </div>
            <div className="hero-proof caption-2">
              <span className="hero-proof-item">
                <CheckIcon size={15} />
                <span>Team of four builders</span>
              </span>
              <span className="hero-proof-item">
                <CheckIcon size={15} />
                <span>Working browser previews below</span>
              </span>
              <span className="hero-proof-item">
                <CheckIcon size={15} />
                <span>Written scope before build</span>
              </span>
            </div>
          </div>

          <figure className="catalogue-feature">
            <div className="catalogue-cover">
              <div className="collection-nav">
                <strong className="title-3">Oak &amp; Form</strong>
                <span className="caption-4">Furniture catalogue</span>
              </div>
              <div className="collection-page">
                <Image
                  src={interior}
                  alt="Furnished living room illustrating the Oak & Form retail catalogue concept"
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 92vw, 50vw"
                />
                <div className="collection-caption">
                  <span className="caption-4 collection-caption-tag">Living collection</span>
                  <strong className="title-1">Pieces for everyday living.</strong>
                  <a className="collection-caption-link button-sm" href="#work">
                    <span>Browse concept demo</span>
                    <ArrowDownRightIcon size={16} />
                  </a>
                </div>
              </div>
            </div>
            <figcaption className="catalogue-figcaption caption-2">
              <strong>Oak &amp; Form</strong>
              <span>Concept project · Retail catalogue</span>
            </figcaption>
          </figure>
        </section>

        {/* 2. Services Section */}
        <section id="services" tabIndex={-1} className="studio-services">
          <div className="wrap section">
            <RevealSection>
              <div className="section-header-split">
                <div className="section-header">
                  <p className="eyebrow caption-3">Services</p>
                  <h2 className="heading-2">What we build</h2>
                  <p className="body-3">
                    Each project starts with a concrete operational bottleneck rather than an
                    oversized template.
                  </p>
                </div>
                <Link className="btn-secondary button-sm" href="/services">
                  <span>View service directory</span>
                  <ArrowUpRightIcon size={16} />
                </Link>
              </div>

              <div className="services-grid">
                {services.map((service) => {
                  const IconComponent = service.icon;
                  return (
                    <article
                      id={service.id}
                      key={service.id}
                      tabIndex={-1}
                      className="service-card"
                    >
                      <span className="service-icon-box" aria-hidden="true">
                        <IconComponent size={22} />
                      </span>
                      <h3 className="heading-5">{service.title}</h3>
                      <p className="body-3">{service.detail}</p>
                      <Link
                        className="text-link button-sm service-card-link"
                        href={`/services/${service.slug}`}
                      >
                        <span>Read service details</span>
                        <ArrowUpRightIcon size={16} />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </RevealSection>
          </div>
        </section>

        {/* 3. Mandatory Tagline Reveal Section (B11) */}
        <TaglineReveal />

        {/* 4. Selected Work & Interactive Workflow Demo */}
        <section id="work" tabIndex={-1} className="wrap section">
          <RevealSection>
            <div className="section-header-split">
              <div className="section-header">
                <p className="eyebrow caption-3">Selected work</p>
                <h2 className="heading-2">Interactive website concepts</h2>
                <p className="body-3">
                  Explore two working concepts running locally in your browser. Choose a
                  product or test a quote request using sample details.
                </p>
              </div>
              <Link className="btn-secondary button-sm" href="/work">
                <span>Open all concept studies</span>
                <ArrowUpRightIcon size={16} />
              </Link>
            </div>

            <div className="software-studies">
              <article className="study-row">
                <div className="study-copy">
                  <span className="concept-badge caption-3">Concept project · India</span>
                  <h3 className="heading-3">Oak &amp; Form</h3>
                  <p className="body-3">
                    A furniture retailer needs to answer sizing and pricing questions before a
                    showroom visit. Browse sample pieces and preview an enquiry message.
                  </p>
                </div>
                <CatalogueFlow />
              </article>

              <article className="study-row is-reversed">
                <div className="study-copy">
                  <span className="concept-badge caption-3">
                    Concept project · United States
                  </span>
                  <h3 className="heading-3">Hearth Home Care</h3>
                  <p className="body-3">
                    A home repair team needs job type and location upfront to route work
                    quickly. Select a repair category, enter a sample ZIP code and review the
                    summary.
                  </p>
                </div>
                <RepairDemo />
              </article>
            </div>

            <div className="workflow-wrapper">
              <WorkflowDemo />
            </div>
          </RevealSection>
        </section>

        {/* 5. Target Audiences */}
        <section className="wrap section audience-section" aria-labelledby="audiences-title">
          <RevealSection>
            <div className="section-header">
              <p className="eyebrow caption-3">Target audiences</p>
              <h2 id="audiences-title" className="heading-2">
                Who we help
              </h2>
            </div>

            <dl className="audiences-grid">
              {audiences.map((audience) => (
                <div key={audience.name} className="audience-card">
                  <dt className="heading-5">{audience.name}</dt>
                  <dd className="body-3">{audience.example}</dd>
                </div>
              ))}
            </dl>
          </RevealSection>
        </section>

        {/* 6. Working Process */}
        <section className="process" aria-labelledby="process-title">
          <div className="wrap section">
            <RevealSection>
              <div className="section-header">
                <p className="eyebrow caption-3">Working process</p>
                <h2 id="process-title" className="heading-2">
                  How we work
                </h2>
                <p className="body-3">
                  Bring one example of today’s process, the outcome you want and any dates
                  that matter. We agree on milestones in writing and share working previews in
                  your time zone.
                </p>
              </div>

              <ol className="process-list">
                {processSteps.map((step, index) => (
                  <li key={step.title} className="process-card">
                    <span className="caption-3 process-step-num">0{index + 1}</span>
                    <h3 className="heading-6">{step.title}</h3>
                    <p className="body-6">{step.description}</p>
                  </li>
                ))}
              </ol>
            </RevealSection>
          </div>
        </section>

        {/* 7. About the Team */}
        <section
          id="about"
          tabIndex={-1}
          className="wrap section about-section"
          aria-labelledby="about-title"
        >
          <RevealSection>
            <div className="split-grid">
              <div className="section-header">
                <p className="eyebrow caption-3">Studio profile</p>
                <h2 id="about-title" className="heading-2">
                  About the team
                </h2>
              </div>

              <div className="about-content">
                <p className="title-1 about-lead">
                  We are a software team of four welcoming projects from India, the US and
                  beyond. You work directly with the people who design your site, connect your
                  tools and walk you through the finished work.
                </p>

                {company.members.length > 0 ? (
                  <div className="members-grid">
                    {company.members.map((member) => (
                      <div key={member.name} className="member-card">
                        {member.photo && (
                          <img src={member.photo} width={56} height={56} alt={member.name} />
                        )}
                        <span className="title-3">{member.name}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="studio-facts">
                    <div className="studio-fact-card">
                      <span className="caption-4">Studio setup</span>
                      <strong className="title-3">Team of four builders</strong>
                    </div>
                    <div className="studio-fact-card">
                      <span className="caption-4">Time zones</span>
                      <strong className="title-3">India, United States and remote</strong>
                    </div>
                  </div>
                )}

                {products.length > 0 && (
                  <div className="products-grid" aria-label="Confirmed products">
                    {products.map((product) => (
                      <article key={product.name} className="product-card">
                        <h3 className="heading-6">{product.name}</h3>
                        <p className="body-6">For {product.audience}</p>
                        <span className="caption-4">Stage: {product.status}</span>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </RevealSection>
        </section>

        {/* 8. FAQ Section */}
        <section className="faq" aria-labelledby="faq-title">
          <div className="wrap section">
            <RevealSection>
              <div className="split-grid">
                <div className="section-header">
                  <p className="eyebrow caption-3">Common questions</p>
                  <h2 id="faq-title" className="heading-2">
                    Client questions
                  </h2>
                  <p className="body-3">
                    Clear answers about scope, collaboration, human review and project
                    handover.
                  </p>
                  <Link className="text-link button-sm" href="/insights">
                    <span>Read practical AI guides</span>
                    <ArrowUpRightIcon size={16} />
                  </Link>
                </div>

                <div className="faq-list">
                  {faqItems.map((item) => (
                    <details key={item.question} className="faq-item">
                      <summary className="faq-summary title-3">
                        <span>{item.question}</span>
                        <CaretDownIcon size={18} className="faq-chevron" />
                      </summary>
                      <p className="faq-answer body-3">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* 9. Contact / Final CTA Section */}
        <section className="contact" id="contact" tabIndex={-1} aria-labelledby="contact-title">
          <div className="wrap section">
            <RevealSection>
              <div className="split-grid">
                <div className="contact-intro">
                  <div className="section-header">
                    <p className="eyebrow caption-3">Start a conversation</p>
                    <h2 id="contact-title" className="heading-2">
                      Tell us what you want to build
                    </h2>
                    <p className="body-3">
                      Share a short brief with your business type, country or time zone, and
                      what a customer or teammate should be able to do.
                    </p>
                  </div>

                  <blockquote className="brief-example">
                    <span className="caption-3 brief-example-label">Example project note</span>
                    <p className="body-3">
                      “We run a repair service in Texas. Customers email photos, but we usually
                      have to call back for their ZIP code and job details. Could our website
                      collect those first?”
                    </p>
                  </blockquote>

                  <div className="contact-options">
                    <a
                      className="btn-primary button-md"
                      href={primaryAction.href}
                      download={primaryAction.download || undefined}
                      target={primaryAction.external ? "_blank" : undefined}
                      rel={primaryAction.external ? "noopener noreferrer" : undefined}
                    >
                      <PrimaryActionIcon kind={primaryAction.kind} />
                      <span>{primaryAction.label}</span>
                    </a>

                    {channels.email && channels.whatsapp && (
                      <a
                        className="btn-secondary button-md"
                        href={`https://wa.me/${channels.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ChatCircleIcon size={18} />
                        <span>Message on WhatsApp</span>
                      </a>
                    )}

                    {(channels.email || channels.whatsapp) && (
                      <a className="btn-ghost button-sm" href="/project-brief.txt" download>
                        <DownloadSimpleIcon size={16} />
                        <span>Blank brief template</span>
                      </a>
                    )}

                    {!channels.email && !channels.whatsapp && (
                      <p className="caption-2 contact-note">
                        Direct company email and WhatsApp details will be published here before
                        launch. Use the form beside this note or download the blank template to
                        prepare your brief now.
                      </p>
                    )}
                  </div>
                </div>

                <BriefBuilder companyEmail={channels.email} />
              </div>
            </RevealSection>
          </div>
        </section>
      </main>

      <Footer homepage />
    </>
  );
}
