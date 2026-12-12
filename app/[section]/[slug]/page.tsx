import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowUpRightIcon, DownloadSimpleIcon } from "../../../components/Icons";
import { getPrimaryContactAction } from "../../../lib/contact";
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
  const primaryAction = getPrimaryContactAction();

  return (
    <article className="reading-article">
      <div className="reading-cover studio-cover">
        <Link className="reading-back button-sm" href={"/" + section}>
          <ArrowLeftIcon size={16} />
          <span>{section === "services" ? "All services" : "All insights"}</span>
        </Link>
        <h1 className="heading-1">{page.title}</h1>
        <p className="reading-intro title-2">{page.description}</p>
      </div>

      {page.sections.map(([heading, paragraph]) => (
        <section className="reading-section" key={heading}>
          <h2 className="heading-5">{heading}</h2>
          <p className="body-3">{paragraph}</p>
        </section>
      ))}

      <div className="reading-actions">
        <a
          className="btn-primary button-md"
          href={primaryAction.href}
          download={primaryAction.download || undefined}
          target={primaryAction.external ? "_blank" : undefined}
          rel={primaryAction.external ? "noopener noreferrer" : undefined}
        >
          {primaryAction.kind === "brief" ? (
            <DownloadSimpleIcon size={18} />
          ) : (
            <ArrowUpRightIcon size={18} />
          )}
          <span>{primaryAction.label}</span>
        </a>
        <Link className="btn-secondary button-md" href={page.related}>
          <span>{page.relatedLabel}</span>
          <ArrowUpRightIcon size={18} />
        </Link>
      </div>
    </article>
  );
}
