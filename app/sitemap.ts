import type { MetadataRoute } from "next";
import { sections, sectionNames } from "../lib/launch-content";
import { parsedSiteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!parsedSiteUrl) return [];

  const paths = [
    "/",
    "/work",
    "/privacy",
    "/terms",
    ...sectionNames.flatMap((name) => [
      "/" + name,
      ...sections[name].pages.map(({ slug }) => "/" + name + "/" + slug),
    ]),
  ];

  return paths.map((path) => ({
    url: new URL(path, parsedSiteUrl).href,
  }));
}
