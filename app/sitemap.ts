import type { MetadataRoute } from "next";
import { sections, sectionNames } from "../lib/launch-content";
import { siteOrigin } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  const paths = ["/", "/work", ...sectionNames.flatMap((name) => [
    "/" + name,
    ...sections[name].pages.map(({ slug }) => "/" + name + "/" + slug),
  ])];
  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
