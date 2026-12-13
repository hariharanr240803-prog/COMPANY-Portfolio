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
  const visible = featured ? filtered.slice(0, 3) : filtered;
  return (
    <div className={featured ? "gallery gallery-featured" : "gallery"}>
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
      <div className="project-grid" aria-live="polite">
        {visible.map((project) => (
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
