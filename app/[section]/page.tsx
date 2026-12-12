import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRightIcon } from "../../components/Icons";
import ServiceDirectory from "../../components/ServiceDirectory";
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

  return (
    <>
      <div className="reading-cover studio-cover">
        <h1 className="heading-1">{title}</h1>
        <p className="reading-intro title-2">{description}</p>
      </div>

      {section === "services" ? (
        <div className="service-index">
          <ServiceDirectory heading="h2" />
        </div>
      ) : (
        <ul className="reading-list">
          {pages.map((page) => (
            <li key={page.slug} className="reading-list-card">
              <h2 className="heading-5">
                <Link className="reading-list-link" href={`/${section}/${page.slug}`}>
                  <span>{page.title}</span>
                  <ArrowUpRightIcon size={18} />
                </Link>
              </h2>
              <p className="body-3">{page.description}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
