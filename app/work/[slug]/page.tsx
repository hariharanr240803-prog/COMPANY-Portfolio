import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { PageIntro, StartProject } from "../../../components/PageIntro";
import { DemoScreen } from "../../../components/ConceptDemos";
import { projects } from "../../../lib/projects";
import { pageMetadata } from "../../../lib/seo";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}
export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(
    "/work/" + project.slug,
    project.title,
    project.description,
  );
}
export default async function CaseStudy({ params }: Props) {
  const project = await getProject(params);
  return (
    <>
      <a className="skip button-sm" href="#main">
        Skip to content
      </a>
      <Header />
      <main className="wrap company-main" id="main" tabIndex={-1}>
        <PageIntro
          {...project}
          label={project.category + " / " + project.kind}
        />
        <div className="detail-layout">
          <div className="detail-stack">
            <section className="detail-group">
              <h2>Project challenge</h2>
              <p>{project.challenge}</p>
            </section>
            <section className="detail-group">
              <h2>Implemented solution</h2>
              <p>{project.solution}</p>
            </section>
            <section className="detail-group">
              <h2>Built with</h2>
              <p>{project.technologies.join(" · ")}</p>
            </section>
          </div>
          <section id="demo" aria-label="Interactive project">
            {project.demo ? (
              <DemoScreen kind={project.demo} />
            ) : (
              <Image
                className="case-image"
                src={project.screenshot}
                alt={project.alt}
                width={840}
                height={520}
                sizes="(max-width:760px) 90vw, 45vw"
              />
            )}
          </section>
        </div>
        <div className="inner-actions">
          <StartProject />
          {project.liveUrl && !project.demo && (
            <Link className="inline-action" href={project.liveUrl}>
              View live project ↗
            </Link>
          )}
          <Link className="inline-action" href="/work">
            All projects
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
