import Link from "next/link";
import {
  GlobeIcon,
  GitBranchIcon,
  SparkleIcon,
  ShieldCheckIcon,
  ChatCircleIcon,
} from "./Icons";
import IndustryArt from "./IndustryArt";
import {
  faqs,
  industries,
  industryAnchor,
  processSteps,
  testimonials,
  type FAQ,
} from "../lib/business";
import { technologies } from "../lib/technologies";
import { ArrowUpRightIcon, CaretDownIcon } from "./Icons";

export function SectionIntro({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <header className="section-intro">
      <p className="section-kicker">{label}</p>
      <h2 className="heading-2">{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}
export function IndustryList({ detailed = false }: { detailed?: boolean }) {
  const Heading = detailed ? "h2" : "h3";
  return (
    <div className="industry-list">
      {industries.map((industry, index) => (
        <article key={industry.name} id={industryAnchor(industry.name)}>
          <IndustryArt index={index} />
          <Heading className="heading-6">{industry.name}</Heading>
          <p>{industry.application}</p>
          {detailed && (
            <>
              <p>{industry.example}</p>
              <Link
                className="inline-action"
                href={"/services/" + industry.service}
              >
                Explore the service <ArrowUpRightIcon size={15} />
              </Link>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
export function TechnologyList() {
  return (
    <dl className="tech-list">
      {technologies.map((group, index) => (
        <div key={group.category}>
          <dt>
            <span className="technology-symbol" aria-hidden="true">
              {
                [
                  <GlobeIcon key="front" size={32} />,
                  <ChatCircleIcon key="integrate" size={32} />,
                  <GitBranchIcon key="back" size={32} />,
                  <SparkleIcon key="ai" size={32} />,
                  <GlobeIcon key="data" size={32} />,
                  <ShieldCheckIcon key="security" size={32} />,
                ][index]
              }
            </span>
            <small>{group.status}</small>
            <strong>{group.category}</strong>
          </dt>
          <dd>
            <div className="technology-pills">
              {group.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
            <p>{group.context}</p>
          </dd>
        </div>
      ))}
    </dl>
  );
}
export function ProcessList() {
  return (
    <ol className="process-list">
      {processSteps.map(([title, body], index) => (
        <li key={title}>
          <small>0{index + 1}</small>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  );
}
export function FaqList({ items = faqs }: { items?: FAQ[] }) {
  return (
    <div className="faq-list">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <CaretDownIcon size={17} />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="band wrap">
      <SectionIntro
        label="Client feedback"
        title="Experiences that build confidence."
      />
      {testimonials.map((item) => (
        <figure className="client-quote" key={item.company + item.name}>
          <blockquote>{item.quote}</blockquote>
          <figcaption>
            {item.image && (
              <img src={item.image} alt="" width="48" height="48" />
            )}
            {item.name} · {item.position}, {item.company}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
