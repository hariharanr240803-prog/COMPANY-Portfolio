<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio file map

Paths are relative to this project root.

| Area | Start here |
| --- | --- |
| Homepage and section copy | `app/page.tsx` renders `/`. Homepage-specific styles are in `app/homepage.css`. |
| Header and mobile menu | `components/Header.tsx` exports `Header` and `Brand`. The homepage passes the `homepage` prop. |
| Design refinement | Shared section compositions live in `app/refinement.css`. Previews use `components/ServicePreview.tsx` and `components/IndustryArt.tsx`. The benefit reveal uses `components/TaglineReveal.tsx`. |
| Hero | `app/page.tsx` and `components/WorkflowPreview.tsx` render the headline and software dashboard. Styles live in `app/homepage.css`. |
| Selected Work | `lib/projects.ts` supplies the filterable `components/ProjectGallery.tsx`, `app/work/page.tsx` and `app/work/[slug]/page.tsx`. Demos are in `components/ConceptDemos.tsx` and `components/HomepageDemos.tsx`. |
| Services | The homepage uses `components/ServicesShowcase.tsx` and `components/services-showcase.css`. `lib/services.ts` supplies `components/ServiceDirectory.tsx` and service detail pages under `app/[section]/[slug]/page.tsx`. |
| Contact and brief builder | `lib/contact.ts` validates optional channels. `components/BriefBuilder.tsx` prepares local briefs on the homepage and `/contact`. |
| Company pages | `lib/sections.ts` and `app/[section]/page.tsx` cover Services, Industries, About, Insights and Contact. Shared layout styles live in `app/company.css`. |
| Icons | Consistent Phosphor SVG icons live in `components/Icons.tsx`. |
| Shared styles, SEO and config | `app/layout.tsx` imports `app/globals.css`. `lib/seo.ts` validates `SITE_URL`/`company.domain` safely. Company details live in `lib/company.ts`. |
| Legal and error pages | Custom 404 is `app/not-found.tsx`. Legal routes live in `app/privacy/page.tsx` and `app/terms/page.tsx`. Branded icons and OG images are in `app/icon.svg`, `app/apple-icon.tsx` and `app/opengraph-image.tsx`. |
| Footer | Shared `components/Footer.tsx` used across all routes, styled by `.site-footer` in `app/globals.css`. |

## Editing and local preview

- Confirm the working directory is the attached portfolio project. Start with this map and read only the requested section and its direct dependencies.
- If a path is unclear or stale, search by visible text, section ID or component name within the relevant source folder. Skip dependencies, caches, build output (including `.next*`), generated files and secrets during discovery. For code changes, open the specific bundled Next.js guide required above directly. Update the map when mapped paths change.
- Make the smallest complete edit. Scope CSS and motion to the affected section. Change the first-screen header or hero only when explicitly requested.
- Reuse the running local preview and its port. If needed, start one from the root with `npm.cmd run dev -- --hostname 127.0.0.1` and use the URL printed by Next.js.
- For small copy, spacing or style edits, inspect the affected section in the running preview. Use type checks or a production build and broader checks for shared styles, routing, dependency or build changes when warranted.
- Refresh the right-side Codex preview when the user asks to see the result. Reply briefly with what changed, the files edited, and what was verified.
