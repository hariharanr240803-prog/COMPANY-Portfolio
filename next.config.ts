import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return [
      ["business-website-development", "business-websites"],
      ["workflow-automation", "ai-automation"],
      ["custom-ai-agents", "ai-agents"],
      ["website-app-security-reviews", "secure-websites"],
    ].map(([oldSlug, slug]) => ({ source: "/services/" + oldSlug, destination: "/services/" + slug, permanent: true }));
  },
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
};

export default config;
