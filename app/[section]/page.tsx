import ServiceDirectory from "../../components/ServiceDirectory";
import { notFound } from "next/navigation";
import { isSectionName, sections } from "../../lib/launch-content";
import { pageMetadata } from "../../lib/seo";

type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  if (!isSectionName(section)) notFound();
  const { title, description } = sections[section];
  return pageMetadata("/" + section, title, description);
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  if (!isSectionName(section)) notFound();
  const { title, description, pages } = sections[section];
  return <>
    <div className="reading-cover studio-cover"><h1>{title}</h1>
    <p className="reading-intro">{description}</p></div>
    {section === "services" ? <div className="service-index"><ServiceDirectory heading="h2" /></div> : <ul className="reading-list">
      {pages.map((page) => (
        <li key={page.slug}>
          <h2><a href={`/${section}/${page.slug}`}>{page.title} <span aria-hidden="true">↗</span></a></h2>
          <p>{page.description}</p>
        </li>
      ))}
    </ul>}
  </>;
}
