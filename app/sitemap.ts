import type { MetadataRoute } from "next";
import { parsedSiteUrl } from "../lib/seo";
import { insights } from "../lib/launch-content";
import { services } from "../lib/services";
import { projects } from "../lib/projects";
import { sectionNames } from "../lib/sections";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!parsedSiteUrl) return [];
  const paths = [
    "/",
    "/work",
    "/privacy",
    "/terms",
    ...sectionNames.map((name) => "/" + name),
    ...services.map((item) => "/services/" + item.slug),
    ...insights.map((item) => "/insights/" + item.slug),
    ...projects.map((item) => "/work/" + item.slug),
  ];
  return paths.map((path) => ({ url: new URL(path, parsedSiteUrl!).href }));
}
