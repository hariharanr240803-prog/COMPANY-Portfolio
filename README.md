# Software studio website

A Next.js portfolio with a homepage, four service descriptions under `/services`, and practical AI articles under `/insights`. The App Router generates the content pages at build time. Preview photography uses responsive Next.js images and the Geist font is bundled locally.

## Run locally

Run `npm install`, then `npm run dev`. Open http://localhost:3000. For a production preview, run `npm run build` and `npm start`.

## Studio details

Edit `lib/company.ts` for the wordmark, optional logo path, email, international WhatsApp number, and future member names and photo paths. Store local assets in `public`. Empty contact fields hide their links.

## Agreed stack

Frontend: Next.js with TypeScript and the App Router. Future backend: Python. Future database: PostgreSQL. Enquiry handling and persistent data features are planned for later. The homepage runs with Next.js alone.

## Concepts and imagery

Patchdesk is an interactive issue-triage concept for a software team. Hearth Home Care is a quote-request concept for a US home-services business. Sample issues and quote fields illustrate the designs. Their previews are original layouts composed in HTML and CSS. The house photograph is from Unsplash.


## Launch SEO

Set `SITE_URL` or edit `company.domain` in `lib/company.ts` to the canonical HTTPS origin before the production build. Until an origin is configured, pages carry a noindex directive and the XML sitemap has no URLs. Add the real company name and business contact details before publication. After deployment, verify the public sitemap and submit it through Google Search Console.

Keyword research used live English search results and competing service pages in India and the US. These phrases indicate service or informational intent. Search volumes and ranking difficulty have not been measured.

| Page | Primary phrase | Supporting intent |
| --- | --- | --- |
| Home | business websites and workflow automation | software studio for small businesses |
| Business websites | small business website development | online product catalogue, quote request website |
| Automation | workflow automation for small businesses | enquiry routing, CRM updates |
| AI agents | custom AI agents for business workflows | AI enquiry summaries, human-reviewed drafts |
| Security | website and app security reviews | access control review, prioritised fixes |
| Insights | first AI workflow, AI customer enquiry drafts | choosing a pilot, evaluating human review |

Research references are [Clutch's India small-business web development directory](https://clutch.co/in/web-developers/small-business), [Webthropic's US service page](https://www.webthropic.com/us/), and [Google's SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

US home-service results pair “contractor website design” with quote requests and service areas. The website-development page uses the Hearth Home Care concept to illustrate that intent and Patchdesk for software workflows. [Web Landscapes](https://weblandscapes.com/contractor-websites/)

Small-business automation results describe inbox routing, CRM updates and draft approval. The automation page addresses repeatable rules, the AI service page addresses interpreting messages, and the guides cover choosing, designing and testing a human-reviewed workflow. [Interprogram](https://interprogram.com/services/ai-workflow-automation)

Search intent for AI services includes “AI workflow automation” for teams connecting repeatable tasks, and “custom AI agent development” for teams scoping an assistant around a defined input and human approval. The service overview and AI agent page use these phrases with concrete enquiry examples. Additional qualitative references include [SmallBiz Australia’s services](https://smallbiz.com.au/services) and [Miftah Digital’s AI automation services](https://miftahdigital.co.uk/services/ai-agents).
