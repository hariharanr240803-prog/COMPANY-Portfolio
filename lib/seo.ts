import type { Metadata } from "next";
import { company } from "./company";

const localHosts = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

/**
 * Safely parses a configured origin string into a valid HTTP(S) URL.
 * Returns null instead of throwing when the value is blank or malformed.
 */
export function parseSiteOrigin(rawValue?: string): URL | null {
  const trimmed = rawValue?.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const parsedSiteUrl = parseSiteOrigin(
  process.env.SITE_URL || company.domain,
);
export const siteOrigin = parsedSiteUrl ? parsedSiteUrl.origin : "";
export const isPreview =
  !parsedSiteUrl || localHosts.has(parsedSiteUrl.hostname);

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  type: "article" | "website" = "website",
): Metadata {
  const canonicalUrl = parsedSiteUrl
    ? new URL(path, parsedSiteUrl).href
    : undefined;

  return {
    title: path === "/" || path === "/404"
      ? { absolute: `${title} | ${company.name}` }
      : title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    robots: isPreview
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type,
      siteName: company.name,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${company.name}: Software development, AI and automation`,
        },
      ],
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
