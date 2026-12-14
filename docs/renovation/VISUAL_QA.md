# Final architectural-design QA

## Review target

- Date: December 13, 2026 (America/Chicago).
- Repository/branch: `timntbb/vertalis-website` / `renovation/vertalis-2026-12`.
- Sitewide implementation: `ecc958b8ce714e7b6a2b63c0452f0c8dc4b23c53`.
- Final application revision: `8fd0136fd9baa7c0321b64346526518028461684`.
- Final Vercel preview: [open website](https://vertalis-website-330pnpy9r-timntbbs-projects.vercel.app) · [Insights](https://vertalis-website-330pnpy9r-timntbbs-projects.vercel.app/insights).
- Deployment: `dpl_Cyo9pWGXSCfqTgkKoXHSX6JoSu9g`, READY. Vercel target is null (nonproduction preview).
- Temporary review-access links are supplied privately in chat; no access token is stored in this repository.

## Scope and result

The approved Lovable architectural direction is now integrated into the existing Next.js site. The homepage has the original approved charcoal/copper artwork, large DM Sans headings with Instrument Serif accents, the original shield/wordmark, a five-practice explorer, and editorial approach/process sections. It contains no portrait or Insights feed.

The shared system covers the service index and five practice pages; five About topics and the attorney biography; the standalone Insights hub and all 35 article pages; the glossary and all 84 term pages; consultation, Connect, Terms/Privacy, and the custom 404. Existing URLs, substantive legal text, logos, real photographs, metadata, schemas, AI-readable exports, and production safeguards remain.

No unresolved implementation finding remains from the completed source, build, route, and desktop browser audits. Validation limits are stated below.

## Automated checks

| Check | Result |
| --- | --- |
| Explicit preview build and TypeScript | Passed at the sitewide milestone and final CSS correction |
| Full repository ESLint | Passed; final subsequent application change was CSS only |
| Existing JavaScript behavior/safety suite | 69 passed at the sitewide milestone |
| Python AI-content/export suite | 7 passed |
| SEO and environment checks | Passed: 136 pages, 119 article/glossary breadcrumb sets, five service entities |
| Built-page and local HTTP audit | 138 routes; zero issues |
| Hosted output | Homepage, Insights, robots, Markdown, llms directory and manifest return 200; missing page returns 404 |
| Hosted/local generated-content fingerprints | All 136 match |
| Preview isolation | Sampled responses contain noindex/nofollow/noarchive; HTML has noindex metadata; robots disallows all paths; no production GA loader |
| Source/tree integrity | Authenticated GitHub milestone trees match local committed trees |
| Production | Main SHA and production deployment/aliases unchanged |

Evidence: [rendered/HTTP audit](visual-site-audit.json) · [hosted audit](visual-hosted-audit.json).

Existing test harness imports were updated for the new fonts, shared wordmark and shared category functions. Required-field, provider-confirmation, error/retry, concurrent-submit, timezone/date, noindex and analytics assertions remain in place.

## Fresh independent source review

- Preserved all 64 About paragraphs, 22 section-heading groups, topic data and original diagrams.
- Preserved Tim's normalized visible text, 13 links, four photographs and their attributes.
- Preserved service data, route names, structured-data setup and substantive copy.
- Authored Insights text/string AST fingerprints match before/after the prose-class-only SAFE article change; the calculator component's SHA-256 is unchanged.
- Corrected a missing Formation & Ownership category mapping and aligned article labels/related services with the hub's normalized categories.
- Removed overflow scroll ancestors that prevented intended sticky reading/topic rails.
- Added responsive practice-explorer focus transfer only when the focused view becomes hidden. An in-memory harness exercised both directions, selected-practice focus, absence of unrelated focus movement and listener cleanup.
- Unified wide-screen gutters; applied dark copper focus/link styling on warm editorial surfaces; restored the original Connect wordmark; aligned related-glossary sections.

## Root browser checks

The first live pass used the sitewide preview at `ecc958b`. The final regression pass used `8fd0136`, which adds only the fixed-header clearance correction. Captures linked below are from the final revision.

| Area | Observed result |
| --- | --- |
| Homepage | Approved artwork loads, original branding appears, no portrait or article feed, desktop has no horizontal overflow |
| Motion and services | Pause control changes to Play; keyboard ArrowDown changes selected practice, corresponding detail/link and query state; practice link opens the correct service |
| Service templates | Architectural hero, five-practice directory, detail content and section navigation render coherently; approach anchor lands below header |
| Insights | Header opens /insights; own masthead, search, topics, featured article and full archive |
| Search/filter state | Operating agreement search returns three results and survives reload; clearing filters works; Employees returns two articles |
| Article navigation | Employee/contractor article shows Employees and links People & Operations; contents links reach the correct heading below header |
| Reading rails | Article and Insights topic rails remain sticky at 112px while scrolling |
| Glossary | Search for fiduciary returns one result; native disclosure opens; full term route and cream definition panel render |
| About/biography | Founder topic uses coordinated hero/editorial navigation; all four biography photographs load; biography has no document overflow |
| Consultation | Header Contact opens message mode; empty submit focuses required name field; switching to calendar updates URL/focus and real available dates/times load |
| Connect | Shared original wordmark and contact/update layout render; empty request focuses required email; no submission sent |
| Legal/404 | Terms/Privacy display new typography and section links; branded missing-page recovery opens Services |
| SAFE article | Original interactive model renders and Run Simulation updates before/after state; prose has its own reading column and underlined links |
| Skip link | Keyboard activation focuses main-content |
| Console | No site errors observed in captured logs; extension-only metadata errors excluded |

### Final live defect and correction

Route changes could position the main at viewport 0, leaving breadcrumb text at approximately 68px behind the 84px fixed header. The final CSS introduces a responsive header-height token and main scroll margin. Repeating an actual hub-to-article navigation on the final preview placed the main at 84px and breadcrumbs at approximately 152px with document scrollY 0. Existing article contents navigation remains clear of the header.

## Screenshots

[Before-and-after comparison and Insights gallery](VISUAL_COMPARISON.md). Original browser JPEGs are 1348 x 926, matching the baseline capture size. Screenshots are actual implemented pages, not generated mockups. The small review control at the right edge belongs to the Vercel preview.

## Validation limits and continuation

- Desktop browser interactions and all-template source/rendered-route checks are complete. The available cloud browser has no viewport/emulation control; an attempted normal browser zoom shortcut did not change its CSS viewport. Real mobile-device rendering and final-site mobile browser interaction remain unverified. Responsive source and focus-harness checks are not represented as mobile-device tests.
- The earlier Lovable mobile screenshots document only the approved prototype. An additional external Lovable QA request did not execute; no final-site mobile results are attributed to it.
- No real inquiry, newsletter request or booking was submitted. Email/provider behavior is covered by existing mocked tests; live calendar loading was observed.
- No full accessibility certification, measured ranking/conversion gain, or performance score improvement is claimed.
- Production requires separate explicit written approval. Do not merge, promote the preview artifact, or change production settings. If approved later, build afresh for the production environment because preview output deliberately disables indexing and production analytics.
- Apply any owner refinements on this branch, retain milestone commits, and rerun only affected validation.
