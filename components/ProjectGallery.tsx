"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "../lib/projects";
import { ArrowUpRightIcon } from "./Icons";
import "./gallery.css";

const categories = [
  "All",
  ...new Set(projects.map((project) => project.category)),
];
export default function ProjectGallery({
  featured = false,
}: {
  featured?: boolean;
}) {
  const [category, setCategory] = useState("All");
  const filtered =
    category === "All"
      ? projects
      : projects.filter((project) => project.category === category);
  const Heading = featured ? "h3" : "h2";

  return (
    <div className={featured ? "gallery studio-gallery" : "gallery"}>
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((item) => (
          <button
            key={item}
            aria-pressed={item === category}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className={featured ? "work-files" : "project-grid"} aria-live="polite">
        {filtered.map((project) => featured ? (
          <article className="work-file" key={project.slug} data-kind={project.demo}>
            <Link className="file-art" href={"/work/" + project.slug}
              aria-label={"Read the " + project.title + " case study"}>
              <div className="file-stack">
                <Image src={project.screenshot} alt={project.alt} width={840} height={520}
                  sizes="(max-width: 760px) 80vw, 40vw" />
                <span className="file-tab">{project.category}</span>
              </div>
            </Link>
            <div className="file-info">
              <div>
                <small>{project.kind}</small>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <Link href={project.liveUrl || "/work/" + project.slug}
                aria-label={"Try demo: " + project.title}>
                Try demo <ArrowUpRightIcon size={16} />
              </Link>
            </div>
          </article>
        ) : (
          <article className="project-card" key={project.slug}>
            <Link
              href={"/work/" + project.slug}
              className={"project-shot shot-" + project.demo}
            >
              <span className="browser-chrome" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>Concept workspace</span>
              </span>
              <Image
                src={project.screenshot}
                alt={project.alt}
                width={840}
                height={520}
                sizes={
                  featured
                    ? "(max-width: 760px) 90vw, 60vw"
                    : "(max-width: 640px) 90vw, 45vw"
                }
              />
            </Link>
            <div className="project-copy">
              <small>
                {project.category} · {project.kind}
              </small>
              <Heading>{project.title}</Heading>
              <p>{project.description}</p>
              <span className="project-tech">
                {project.technologies.join(" / ")}
              </span>
              <div className="project-links">
                <Link href={"/work/" + project.slug}>
                  Case study <ArrowUpRightIcon size={15} />
                </Link>
                {project.liveUrl && (
                  <Link href={project.liveUrl}>
                    {project.kind === "Concept demonstration"
                      ? "Open demo"
                      : "View project"}{" "}
                    <ArrowUpRightIcon size={15} />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
