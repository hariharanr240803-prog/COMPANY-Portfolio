import type { Metadata } from "next";
import { company } from "./company";

export const siteOrigin = process.env.SITE_URL || company.domain;
const localHosts = ["localhost", "127.0.0.1", "[::1]"];
const isPreview = !siteOrigin || localHosts.includes(new URL(siteOrigin).hostname);

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    ...(siteOrigin && { alternates: { canonical: new URL(path, siteOrigin).href } }),
    ...(isPreview && { robots: { index: false, follow: true } }),
  };
}
