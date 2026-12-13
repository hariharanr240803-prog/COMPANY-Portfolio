# Software development company website

An existing Next.js App Router site for small-business websites, automation, AI assistants and custom software. Run `npm ci` and `npm run dev`. For production, run `npm run build` followed by `npm start`. Run `npx tsc --noEmit` after the build for a separate type check.

## Launch configuration

Set these values in the host's build environment or in an untracked local `.env.local` and rebuild. Public variables are included in the browser bundle.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_COMPANY_NAME` | Confirmed public company name. Defaults to [Company Name]. |
| `SITE_URL` | Canonical public origin, including https. Without it, pages carry noindex and the sitemap is empty. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Verified company inbox. Enables the email draft handoff. |
| `NEXT_PUBLIC_CONTACT_WHATSAPP` | Verified international WhatsApp number including country code. Enables the WhatsApp handoff. |

Company settings, optional logo, confirmed team and INR budget bands live in `lib/company.ts`. Leave unverified contact settings blank. Use `lib/services.ts`, `lib/projects.ts`, `lib/business.ts` and `lib/technologies.ts` to manage services, projects, industries, FAQs, approved testimonials and technology categories. Articles live in `lib/launch-content.ts` and `lib/resources.ts`. Project screenshots are captured from the local working prototypes.

## Enquiries and demos

The form validates and prepares a downloadable or copyable brief on the visitor's device. The optional email and WhatsApp actions open an external draft. Visitors send it themselves. All demos use sample data and local state.

Direct form delivery requires a real backend. No submission endpoint or provider keys are consumed by this version. To enable delivery, select and configure a provider and verified recipient, add a server-side route that validates input and handles delivery failures, and keep its credentials in server-only environment variables. Connect the form to that route and report receipt only after server confirmation. Review the privacy text for the actual provider, processing and retention before enabling it.
