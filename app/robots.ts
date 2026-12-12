import type { MetadataRoute } from "next";
import { parsedSiteUrl } from "../lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(parsedSiteUrl ? { sitemap: new URL("/sitemap.xml", parsedSiteUrl).href } : {}),
  };
}
