import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro, StartProject } from "../../../components/PageIntro";
import { DemoScreen } from "../../../components/ConceptDemos";
import { FaqList } from "../../../components/BusinessSections";
import { insights } from "../../../lib/launch-content";
import { services } from "../../../lib/services";
import { projects } from "../../../lib/projects";
import { pageMetadata } from "../../../lib/seo";

type Props = { params: Promise<{ section: string; slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...services.map(({ slug }) => ({ section: "services", slug })),
    ...insights.map(({ slug }) => ({ section: "insights", slug })),
  ];
}
export async function generateMetadata({ params }: Props) {
  const { section, slug } = await params;
  const entries =
    section === "services" ? services : section === "insights" ? insights : [];
  const item = entries.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return pageMetadata(
    "/" + section + "/" + slug,
    item.title,
    item.description,
    section === "insights" ? "article" : "website",
  );
}
export default async function DetailPage({ params }: Props) {
  const { section, slug } = await params;
  if (section === "insights") {
    const article = insights.find((item) => item.slug === slug);
    if (!article) notFound();
    return (
      <article>
        <PageIntro {...article} label="Business technology guide" />
        <div className="article-body">
          {article.sections.map(([title, body]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
        </div>
        <div className="inner-actions">
          <Link className="inline-action" href={article.related}>
            {article.relatedLabel} ↗
          </Link>
          <StartProject />
        </div>
      </article>
    );
  }
  const service = services.find((item) => item.slug === slug);
  if (section !== "services" || !service) notFound();
  const project = projects.find((item) => item.slug === service.project)!;
  return (
    <article>
      <PageIntro {...service} label="Software development services" />
      <div className="detail-layout">
        <div className="detail-stack">
          <section className="detail-group">
            <h2>The business challenge</h2>
            <p>{service.problem}</p>
          </section>
          <section className="detail-group">
            <h2>What we offer</h2>
            <ul>
              {service.examples.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
          <section className="detail-group">
            <h2>In practice</h2>
            <p>{service.scenario}</p>
            <p>{service.benefit}</p>
          </section>
          <section className="detail-group">
            <h2>From discovery to handover</h2>
            <ol>
              {service.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <section className="detail-group">
            <h2>Technology choices</h2>
            <p>{service.technologies}</p>
          </section>
          <section className="detail-group">
            <h2>Common questions</h2>
            <FaqList items={service.faq} />
          </section>
        </div>
        <aside>
          <DemoScreen kind={project.demo} />
          <Link className="inline-action" href={"/work/" + project.slug}>
            Read the concept case study ↗
          </Link>
        </aside>
      </div>
      <div className="inner-actions">
        <StartProject />
        <Link className="inline-action" href="/services">
          All services
        </Link>
      </div>
    </article>
  );
}
