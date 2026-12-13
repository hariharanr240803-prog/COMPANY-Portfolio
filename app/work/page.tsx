import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProjectGallery from "../../components/ProjectGallery";
import { PageIntro, StartProject } from "../../components/PageIntro";
import { pageMetadata } from "../../lib/seo";
const title = "Selected work and digital experiences.";
const description =
  "Explore working software concepts, inspect the challenge behind each one and try the interface using sample data.";
export const metadata = pageMetadata("/work", title, description);
export default function WorkPage() {
  return (
    <>
      <a href="#main" className="skip button-sm">
        Skip to content
      </a>
      <Header />
      <main className="wrap company-main" id="main" tabIndex={-1}>
        <PageIntro label="Our work" title={title} description={description} />
        <ProjectGallery />
        <div className="inner-actions">
          <StartProject />
        </div>
      </main>
      <Footer />
    </>
  );
}
