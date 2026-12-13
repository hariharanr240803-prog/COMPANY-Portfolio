import Link from "next/link";
import { notFound } from "next/navigation";
import ServiceDirectory from "../../components/ServiceDirectory";
import BriefBuilder from "../../components/BriefBuilder";
import { IndustryList } from "../../components/BusinessSections";
import { PageIntro, StartProject } from "../../components/PageIntro";
import { ArrowUpRightIcon } from "../../components/Icons";
import { company } from "../../lib/company";
import { insights } from "../../lib/launch-content";
import { isSectionName, sectionInfo, sectionNames } from "../../lib/sections";
import { pageMetadata } from "../../lib/seo";
export function generateStaticParams() {
  return sectionNames.map((section) => ({ section }));
}
type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  if (!isSectionName(section)) notFound();
  const { title, description } = sectionInfo[section];
  return pageMetadata("/" + section, title, description);
}
export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  if (!isSectionName(section)) notFound();
  return (
    <>
      <PageIntro {...sectionInfo[section]} />
      {section === "services" && <ServiceDirectory heading="h2" />}
      {section === "industries" && <IndustryList detailed />}
      {section === "insights" && (
        <div className="article-index">
          {insights.map((item) => (
            <article key={item.slug}>
              <h2>
                <Link href={"/insights/" + item.slug}>{item.title}</Link>
              </h2>
              <p>{item.description}</p>
              <Link
                className="inline-action"
                href={"/insights/" + item.slug}
                aria-label={"Read " + item.title}
              >
                Read guide <ArrowUpRightIcon size={15} />
              </Link>
            </article>
          ))}
        </div>
      )}
      {section === "about" && (
        <>
          <div className="detail-layout">
            <div className="detail-stack">
              <section className="detail-group">
                <h2>Our mission</h2>
                <p>
                  To make useful technology more accessible to businesses by
                  building practical software, intelligent automation and
                  reliable digital experiences.
                </p>
              </section>
              <section className="detail-group">
                <h2>Our vision</h2>
                <p>
                  A growing business should be able to use technology that fits
                  its work, from its first website to the systems its team
                  depends on every day.
                </p>
              </section>
            </div>
            <div className="detail-stack">
              <section className="detail-group">
                <h2>How we develop</h2>
                <p>
                  We start by looking at a real task with the person who does
                  it. We agree on a first release, show working previews and
                  make room for feedback before handover.
                </p>
              </section>
              <section className="detail-group">
                <h2>What we build</h2>
                <p>{company.introduction}</p>
                <Link className="inline-action" href="/services">
                  Explore our five services <ArrowUpRightIcon size={15} />
                </Link>
              </section>
            </div>
          </div>
          {company.members.length > 0 && (
            <section className="detail-group">
              <h2>Our team</h2>
              {company.members.map((member) => (
                <p key={member.name}>
                  {member.name} · {member.role}
                </p>
              ))}
            </section>
          )}
        </>
      )}
      {section === "contact" ? (
        <div className="contact-form-wrap">
          <BriefBuilder />
        </div>
      ) : (
        <div className="inner-actions">
          <StartProject />
        </div>
      )}
    </>
  );
}
