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
| Hero | `app/page.tsx`, section `.opening`. Look for `.opening` and `.catalogue-feature` in `app/homepage.css`. |
| Tagline reveal | `components/TaglineReveal.tsx` implements the word-by-word `IntersectionObserver` reveal section styled by `.tagline-section` in `app/homepage.css`. |
| Selected Work | `app/page.tsx`, section `#work`. Interactive previews use `components/HomepageDemos.tsx`, `components/ConceptDemos.tsx` and shared styles in `components/demos.css`. The separate Work route is in `app/work/page.tsx` with `app/work/work.css`. |
| Services | Homepage service cards use the `services` array and `#services` in `app/page.tsx`, styled by `.services-grid` in `app/homepage.css`. Service directory cards live in `components/ServiceDirectory.tsx` and `components/service-directory.css`. |
| Contact and brief builder | `lib/contact.ts` resolves the primary contact CTA. `components/BriefBuilder.tsx` handles inline-validated local brief generation in `#contact`. |
| Motion and covers | Scroll reveals use `components/RevealSection.tsx` with tokens in `app/globals.css`. Secondary-page cover artwork is in `app/studio-cover.css`. |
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
