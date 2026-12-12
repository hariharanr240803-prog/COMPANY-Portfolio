import { notFound } from "next/navigation";
import { isSectionName, sections } from "../../../lib/launch-content";
import { pageMetadata } from "../../../lib/seo";

type Props = { params: Promise<{ section: string; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { section: string } }) {
  if (!isSectionName(params.section)) return [];
  return sections[params.section].pages.map(({ slug }) => ({ slug }));
}

async function getPage(params: Props["params"]) {
  const { section, slug } = await params;
  if (!isSectionName(section)) notFound();
  const page = sections[section].pages.find((entry) => entry.slug === slug);
  if (!page) notFound();
  return { section, page };
}

export async function generateMetadata({ params }: Props) {
  const { section, page } = await getPage(params);
  return pageMetadata(`/${section}/${page.slug}`, page.title, page.description);
}

export default async function DetailPage({ params }: Props) {
  const { section, page } = await getPage(params);
  return <article>
    <div className="reading-cover studio-cover"><a className="reading-back" href={"/" + section}>{section === "services" ? "← All services" : "← All insights"}</a>
    <h1>{page.title}</h1>
    <p className="reading-intro">{page.description}</p></div>
    {page.sections.map(([heading, paragraph]) => (
      <section className="reading-section" key={heading}>
        <h2>{heading}</h2>
        <p>{paragraph}</p>
      </section>
    ))}
    <div className="reading-actions">
      <a className="primary" href="/#contact">Discuss your project <span aria-hidden="true">↗</span></a>
      <a className="text-link" href={page.related}>{page.relatedLabel}</a>
    </div>
  </article>;
}
