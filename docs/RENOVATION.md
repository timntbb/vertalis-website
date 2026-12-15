# Vertalis website renovation

## Status and authorization

- Started: December 13, 2026 (America/Chicago).
- Status: **The technical/UI baseline is complete. The owner approved the Lovable aesthetic. Sitewide visual integration and the tool-supported final audit are complete. The protected Vercel preview is ready for owner review; Insights is a standalone destination. Final-site mobile-device testing remains unverified, as documented below. Production approval remains pending.**
- Repository: `timntbb/vertalis-website`.
- Dedicated branch: `renovation/vertalis-2026-12`.
- Production baseline: `6b28fa131298eeb0be8ada92c1099104ffd777c1` on `main`.
- Baseline production deployment: `dpl_G5VxnRvsrK1jXERxJhKw529cM46s`.
- Vercel project: `prj_c6rGk3MJdlpfKmwijhcbvFIztkOm`, team `team_3kKY2kTdTnTgGGqT4rJoez0d`.
- Scope: improve the existing site, its usability, conversion paths, technical quality, content discovery, and SEO while retaining the Vertalis shield, wordmark, charcoal/copper palette, network motif, photography, and business-focused positioning.
- **Production approval is NOT granted.** Do not merge to `main`, publish to the production domain, promote a deployment, or change production deployment settings. Tests passing are not deployment authorization. Only a Vercel preview is authorized.
- Keep preview pages out of search engines. Preserve the existing Vercel authentication protection. Apply noindex headers across HTML and static content, robots exclusions, and preview metadata. Do not send preview pageviews to production analytics.
- Do not send real contact requests, subscriptions, or booking confirmations during automated QA. Test interface states with mocked requests/providers and separately verify integration configuration without exposing secrets.

## Current visual preview

- [Open the final architectural preview](https://vertalis-website-330pnpy9r-timntbbs-projects.vercel.app) · [Standalone Insights](https://vertalis-website-330pnpy9r-timntbbs-projects.vercel.app/insights).
- Final application revision: `8fd0136fd9baa7c0321b64346526518028461684`; Vercel deployment `dpl_Cyo9pWGXSCfqTgkKoXHSX6JoSu9g`, READY.
- [Before-and-after gallery](renovation/VISUAL_COMPARISON.md) · [Final visual QA and limitations](renovation/VISUAL_QA.md) · [Hosted evidence](renovation/visual-hosted-audit.json).
- Temporary review-access links are provided privately in chat. Existing Vercel protection and layered noindex controls remain enabled.

## Phased plan and review gates

| Phase | Work | Validation gate | Status |
| --- | --- | --- | --- |
| 1 — Baseline and preview safety | Record production state, audit code and live pages, capture representative screenshots, install dependencies, strengthen preview safeguards. | Initial build/content checks; verify index policy and unchanged production ref. | Complete |
| 2 — Shared design and navigation | Extract shared components from the homepage; unify typography, spacing, accessible focus, navigation, footer, and motion behavior. Preserve all established brand assets. | Typecheck/build; desktop layout and mobile source review; keyboard/menu behavior; route compatibility. | Complete |
| 3 — Homepage and conversion | Refine the hero and service discovery, establish clearer action hierarchy, explain the consultation process, reduce contact friction, and retain authentic attorney trust signals. | Desktop screenshots, responsive source review, CTA/link checks, form validation and mocked success/error states. | Complete |
| 4 — Services and content discovery | Cohesive service templates, useful service-to-Insight links, article navigation/reading experience, glossary and About-page consistency. Preserve existing URLs and substantive legal content. | Service/Insight/glossary page samples; search/filter controls; headings and internal links. | Complete |
| 5 — Technical and SEO cleanup | Remove verified unused code; reduce unnecessary client dependencies; improve animation cost; verify titles/canonicals/social data/schema/sitemap/AI content and production-only IndexNow. | Production-equivalent and preview build checks; existing analytics tests; content and metadata audits. | Complete |
| 6 — Fresh audit and final preview | Independently re-audit the renovated result, resolve observed deficiencies, create/verify Vercel preview, capture comparisons, and provide review instructions. | Route crawl, desktop/keyboard checks, mobile source review, accessibility checks, noindex verification, ready preview deployment, production unchanged. | Complete |
| 7 — Expanded visual direction | Develop a substantially stronger brand-led design using Lovable for an isolated, unpublished visual study. Preserve the actual logos and original charcoal/copper palette. Keep the attorney portrait in a supporting About context. | Inspect the concrete prototype, interactions, links, accessibility behavior and non-indexing controls; record owner feedback. | Approved by owner |
| 8 — Visual implementation | Bring the selected visual components and design into the existing Next.js renovation branch, retaining the completed technical work and established content. | Build/type/lint checks and focused page, navigation, interaction and responsive review at meaningful milestones. | Complete |
| 9 — Renovated visual audit and Vercel preview | Audit the completed visual renovation afresh, resolve deficiencies, and provide new representative before/after screenshots and a protected, non-indexed Vercel preview. | Full relevant functional/SEO checks, visual review, preview controls, and unchanged production verification. | Complete within documented tool limits |

Each phase is committed separately after its validation gate. Later fixes may be additional clearly named commits. Record observations and limits instead of claiming unperformed tests.

## Baseline findings

### Preserve

- Next.js App Router; five established practice areas; current service and article URLs.
- Existing logo assets, copper/charcoal visual identity, neural-network motif, attorney photos, and founder-side positioning.
- Existing page-specific metadata, canonical production URLs, organization/person/service/article/breadcrumb schema, sitemap, Markdown alternates and AI-readable content generation.
- Existing Cal.com booking and contact integrations, privacy cautions, and analytics event names.
- IndexNow workflow is already limited to `main` and production events. No production workflow/settings change is needed.

### Concrete issues observed

1. `app/page.tsx` exports Header/Button used by most other routes, coupling the site shell to a very large client homepage. A separate legacy Header also remains in `app/components`.
2. Homepage contains hundreds of lines of scoped contact CSS duplicating global CSS and a separate contact component.
3. Preview HTML has partial robots metadata, but static Markdown/LLM files lack an explicit noindex header and preview robots currently allows crawling.
4. GA4 and event listeners run in preview environments, mixing review traffic with production measurements.
5. Header Contact goes to the homepage footer instead of the direct consultation page; hidden dropdown keyboard behavior needs review.
6. Services and consultation lack a consistent footer. Service naming differs between navigation and the contact panel (Disputes & Litigation / Disputes & Risk).
7. The Tim Nichols page contains nested `main` landmarks.
8. The network animation runs offscreen/in hidden tabs and does not respond to changed reduced-motion preferences.
9. Breadcrumb UI links use canonical absolute URLs, taking preview visitors to the production site.
10. Smaller supporting text, repeated CTA styling, and uneven page spacing weaken consistency and readability.

Verified findings, measurements and screenshots are recorded below and in the linked evidence files.

## Design decisions

- Evolution of the existing identity: retain the actual shield and wordmark, dark neutral backgrounds, copper accents, existing network artwork and real attorney photography.
- Primary action: free consultation. Secondary actions: browse services, explore relevant guidance, or send a message. Use one consistent visual hierarchy.
- Keep the five service categories intact; do not invent new credentials, testimonials, guarantees, prices, or response commitments.
- Reuse shared navigation, buttons, spacing, headings and footer. Keep essential text visible without animation or JavaScript.
- Improve legibility and touch targets; support visible keyboard focus and reduced motion. Avoid decorative motion dominating reading.
- Retain substantive legal article text; focus this renovation on presentation, findability, and infrastructure.

## Implementation and validation log

### Phase 1

- Confirmed the correct website repository and Vercel project by matching the live domains, production commit and deployment.
- Created the dedicated branch from the production baseline.
- Installed locked dependencies with `npm ci --no-audit --no-fund`.
- Baseline live crawl: 136/136 sitemap pages HTTP 200; exactly one H1, description and canonical per page; no broken internal page targets/fragments or missing image-alt attributes. No skip link on any page. Nested main on Tim bio. Full evidence: `renovation/baseline-audit.json`.
- Captured original desktop home, services and consultation views in `renovation/screenshots/`.
- Added preview-wide X-Robots-Tag, nonproduction metadata, robots exclusions, and production-only GA. Existing Vercel authentication protection remains enabled. These are layered controls; robots exclusion alone is not an indexing guarantee.
- Initial build succeeded; fresh explicit preview build succeeded and generated all 136 Markdown pages.
- `VERCEL_ENV=preview npm run check:seo`: passed 136 pages, 119 article/glossary breadcrumbs, 5 service entities, crawler policy and analytics isolation.
- `node --test tests/preview-safety.test.mjs tests/analytics.test.mjs`: 7/7 passed. TypeScript and `git diff --check`: passed.
- Local Playwright browser installation was unavailable (download denied); browser-based visual inspection and screenshots use the available cloud browser. No alternate access/protection settings were changed.

### Phase 2

- Global site header/footer, one focusable main per route, keyboard-visible skip link, consistent contact destination and glossary discovery.
- Shared buttons, Geist typography, charcoal/copper tokens, readable focus treatment, reduced-motion styles. Existing logo/wordmark preserved.
- Homepage converted to a server component; reduced from 1,409 to 411 lines by extracting shared shell and removing dormant helpers/duplicate styles. Shared contact callout reduced from 418 to 43 lines.
- Fixed Tim bio nested main and removed redundant page footers and Terms-only navigation.
- Canvas pauses offscreen/hidden, responds to reduced-motion changes, cleans up listeners; breadcrumb UI links remain on preview while schema uses production canonical URLs.
- Preview build passed; 145 static outputs and 136 Markdown pages generated. SEO: all 136 pages passed. Safety/analytics: 7/7 tests passed. TypeScript and focused ESLint passed.
- Built-HTML audit: all 136 sitemap pages and /connect have exactly one main/site-header/footer/skip link, valid skip target and no duplicate IDs.
- Browser preview verified desktop menu expansion/Escape/focus return and skip-link navigation to MAIN#main-content. Found pointer-hover/click competition on About and removed hover toggling; click is the intentional disclosure interaction. Recheck on next preview. Desktop document has no horizontal overflow.
- Browser platform exposes no viewport-emulation API; mobile breakpoint/source review is available, but real mobile-device rendering must not be claimed as tested. No unsupported browser workaround was used. The custom 404/main/skip-target task was completed in Phase 4 and verified in final QA.

### Phase 3

- Refined the existing network hero, preserved its core headline and brand, and established a clear consultation/services action hierarchy.
- Five readable service rows use existing illustrations; real attorney portrait and verified credentials support trust. Added an explicit three-step engagement overview and three existing Insights for useful onward reading.
- Consultation offers direct scheduling or a short message using shareable `?view=schedule` / `?view=message` links. Only name, email and a brief message are required; optional business details are collapsed. Field labels, validation feedback, status messages and entry retention improve recovery.
- Corrected the fixed-header offset centrally on the body so page headings cannot sit behind navigation; legacy page-specific compensation will be normalized in Phase 4.
- Calendar loads only in scheduling mode with loading, delayed, failure and direct-link fallbacks. Existing Cal.com booking destination and API integrations retained; no appointment or real inquiry submitted in QA.
- Preview build passed; 136 Markdown pages and matching SEO assertions passed. TypeScript, focused ESLint, whitespace checks and the 7 safety/analytics tests passed. All 15 mocked consultation tests passed (22 total including safety/analytics): required values, confirmed delivery, failure/uncertain delivery with retained entries, retry, pending states and concurrent-submit protection. Email/URL native browser constraints were inspected in rendered props; these tests do not claim browser-native validity coverage.

- Phase 3 Vercel preview `dpl_D5QEDGMxumtcmhv5oyTysDdmchgX` reached READY for the exact milestone commit. Browser verified About opens on first click and closes on Escape, Contact opens message view, empty submit triggers native required focus, malformed email triggers native typeMismatch, optional fields expand, and switching to scheduling updates the URL and loads real available Cal.com dates/times. No inquiry/booking was sent.
- Read-only Vercel environment metadata confirms RESEND_API_KEY, RESEND_FROM_EMAIL and CONTACT_TO_EMAIL already target preview as well as production; no secret values were decrypted or changed. Live delivery remains intentionally unsubmitted.
- Consultation heading starts below the fixed header (H1 top 183.5px; header bottom 84px); no desktop horizontal overflow. Preview meta is noindex/nofollow, no Google tag scripts; no site JavaScript errors observed (browser extension noise excluded).

### Phase 4

- Services now have readable cards, early consultation actions, section navigation and relevant existing Insights. All five practices, substantive service data and URLs remain intact.
- Five About topic pages now use shared server-rendered presentation components; the introduction precedes navigation on small screens. Founders content no longer depends on entrance animation for visibility. All 64 original topic paragraphs, 44 section title/description attributes and data arrays were preserved.
- Tim’s editorial serif headings, all 12 paragraphs, six H2s, five credential entries and four original photos/alts remain. Body/meta/button typography is aligned; below-fold photos have dimensions and lazy loading.
- Insights adds multiword search, clear filter/result feedback, compact discovery cards and query restoration. Article templates improve line length/reading order and derive a keyboard-usable table of contents from actual headings; keyed per article. Glossary search, aliases, term disclosures and related reading remain with improved labeling/legibility.
- Central canonical origin and escaped JsonLd renderer now cover Insights. Published article/glossary data and legal text were not modified.
- Removed verified-unused duplicate Insight dataset/test editor, GlossaryFooter, AboutNodeRail and ExpandableCard. The generic Button now honors its supplied href instead of silently rewriting fragment links to the homepage.
- A rendered-site audit exposed 84 glossary return links with JavaScript-only hash handling. Native canonical slug IDs now match those links. Below 640px the alphabet filter uses a labeled select instead of six rows of letter buttons.
- Privacy/Terms title and existing legal text now appear immediately; the existing arcade remains available in an optional native disclosure. Authored legal content is unchanged.
- Added a branded 404 with a valid main/skip target and useful recovery links.
- Connect updates form now requires explicit delivery confirmation, prevents concurrent submits, retains email on failure, and accurately confirms a request was sent. Readability and native input constraints improved; 10 mocked client tests pass. The active signup API remains in scope for Phase 5 validation/hardening.

- Combined Phase 4 preview build passed after the glossary fix. SEO checks passed all 136 sitemap pages; the rendered-site audit checked 138 pages (including Connect and 404), with zero issues in links/fragments, unique titles/descriptions, canonical targets, main/header/footer/skip structure and text alternatives. Evidence: `renovation/phase-4-audit.json`. TypeScript passed.
- All 32 current safety/analytics/client-flow tests and focused lint on 22 changed JS/TS files pass. Broader repository lint identified 78 pre-existing quote/apostrophe escaping errors and two warnings; scheduled for Phase 5 markup-only cleanup with decoded-text preservation.

### Phase 5

- Removed the unused unauthenticated carousel generation endpoint; retained and hardened both real email endpoints. Requests are JSON objects capped at 16 KiB of received UTF-8 bytes, with type/email/field validation and no reliance on declared Content-Length.
- Genuine email success requires the provider to return a nonempty message ID. Provider failures/configuration gaps return generic 503 responses; logs contain static categories without submitted personal data or raw provider diagnostics. Honeypot behavior is preserved. All 31 mocked API tests pass; no external messages were sent.
- Local production-equivalent build passed after the update; all 136 SEO routes and 138 rendered-page checks passed. This was a local validation build, not a production deployment. All 63 tests and full repository ESLint passed (0 warnings).
- Updated Next and its matching ESLint config to 16.4.5, the documented security baseline in the [official November release](https://nextjs.org/blog/november-2026-security-release). Removed the unused html-to-image dependency and updated affected transitive packages within compatible declared ranges without forced major upgrades. Final full `npm audit --json`: zero reported vulnerabilities across runtime and development dependencies. Evidence: `renovation/phase-5-dependency-audit.json`. This reports the registry audit at validation time, not a guarantee against unknown vulnerabilities.
- Removed the unused legacy Header/Motion and empty blog file; removed the obsolete test-article exclusion; added precise ignores for generated Markdown/LLM/IndexNow outputs and Python caches.
- Fixed 78 existing JSX punctuation lint errors at verified JSXText locations. All 10 affected legal/content modules emit byte-identical JavaScript before/after these markup-only escapes. Evidence: `renovation/phase-5-escaping-validation.json`. Also optimized the existing SVG article image and stabilized static neural-network data. No substantive legal wording changed.
- Corrected header focus when responsive navigation becomes hidden, limited desktop dropdown height with scrolling, and removed the doubled fragment offset (browser confirmed 224px before this fix). Canvas lifecycle cleanup independently reviewed.
- Phase 4 browser checks verified service navigation, multiword search (3 operating-agreement results), topic filter (2 Employee results), empty-state recovery, article keyboard jumps, and fresh contents headings on cross-article navigation. Tool clicks at the union center of a wrapped inline link hit the paragraph gap; keyboard Enter followed the actual link correctly. No site errors observed.
- Glossary browser check: searching “personal guarantee” returns two relevant entries; opening the definition then following “Piercing the Corporate Veil” clears the filter, restores all 84 terms, opens the correct native disclosure and updates the canonical hash.
- Final Phase 5 preview build and generated AI content succeeded. Preview SEO passed 136 pages, 119 article/glossary breadcrumbs and five service entities. TypeScript, full ESLint (zero warnings), all 63 tests and whitespace checks passed after the final lockfile update.
- Built/HTTP audit checked 138 rendered pages and 138 GET routes (137 HTTP 200 plus the intended HTTP 404), with zero issues. Evidence: `renovation/phase-5-preview-audit.json`. The local server and audit ran within one execution session because separate command sessions have isolated networking; no deployment settings were changed. Production-equivalent evidence: `renovation/phase-5-production-audit.json`.

### Phase 6

- Started independent, read-only reviews of completed homepage/conversion/navigation; service/About/content templates; and API/SEO/preview safeguards. Review assignments cross the implementation scopes to provide a fresh assessment.
- Independent technical review passed the API boundaries, preview/production isolation, canonical/schema relationships and dependency consistency. All 136 Markdown exports and IndexNow fingerprints matched the rendered source in a separate in-memory comparison; no private/API/Connect export found.
- Independent content review checked all 35 Insights and 84 glossary terms without missing relationships or duplicate term section IDs. Services, About/Tim and content templates received a scoped source pass.
- Addressed fresh audit findings: keyboard-operable and announced Before/After model controls; correct input-mode group semantics; readable related-glossary heading contrast; preserved focus when consultation panels change; retained focus in founder-diagram popups with Escape dismissal; restored native Enter/Space activation on the retained arcade's Start/Resume buttons. Existing legal content, model calculations and brand assets remain intact.
- The first hosted Phase 5 build (`dpl_AdjF82v1BTRKBZWaJPE23VizghTB`) compiled successfully but failed in the post-build exporter because the native Vercel adapter uses a different rendered-output layout. Fixed the exporter to recognize `.next/output/config.json`, read the static sitemap and canonical HTML/fallbacks there, and mirror only its managed Markdown/LLM/IndexNow outputs into the adapter's static directory. Ordinary local builds still use `.next/server/app`. Missing hosted sources fail explicitly rather than using stale local files. Authored assets, platform routing and function bundles remain untouched. Exact format verified against the [official adapter source](https://github.com/nextjs/adapter-vercel/blob/main/packages/adapter/src/index.ts) and [output handling](https://github.com/nextjs/adapter-vercel/blob/main/packages/adapter/src/outputs.ts).
- All seven offline export regression tests pass (`npm run test:ai`): local/hosted parity and fingerprints, root paths, safe obsolete-file cleanup, handwritten-file protection, missing sources, confined HTML fallbacks and canonical mismatch rejection. At this milestone, all 64 JavaScript tests and full ESLint passed. Final preview build, 136-page SEO gate, TypeScript and whitespace checks passed; hosted results follow below.
- Fresh final built/HTTP audit: 138 rendered pages and 138 GET routes, zero issues. Evidence: `renovation/final-audit.json`. No real form submissions, subscriptions or bookings were made.
- Hosted Phase 6 deployment `dpl_FC5y72uxvxhQk156PQL16YHPYN6D` reached READY at `3e8dc90a813a112c45cff34cc605f548d3ae108a`. Verified HTTP 200 for the homepage, robots, Markdown, LLM directory and IndexNow manifest; unknown route returns 404. Every sampled response includes noindex/nofollow/noarchive; HTML adds noindex metadata; no Google Analytics is loaded in preview. All 136 generated content fingerprints now match the final local build.
- Hosted review exposed timezone-dependent article metadata in 34 of 35 articles. Calendar dates now parse explicitly to UTC; authored labels/content and the previous UTC-hosted timestamps are preserved. Five regression tests verify the actual article page across UTC, Chicago, Tokyo and Auckland. Month-only dates retain their existing first-of-month metadata convention; the one undated article remains undated.
- Browser review exposed a same-route Insights filter reset issue: passing Next's internal history state bypassed its search-param synchronization. The native history update now follows the [documented Next integration](https://nextjs.org/docs/app/getting-started/linking-and-navigating) with a null state. Rechecked on the final preview: Employees gives two results and its query parameter; Articles & guides resets the URL, selects All Insights and restores 35 results; searching “red flags” gives one result and survives reload.
- Latest gate after these corrections: preview build and 136-page SEO checks, TypeScript, full ESLint, all 69 JavaScript tests, and refreshed 138-route audit pass. The seven exporter tests remain passing; no dependency changes since the zero-finding audit.
- Final implementation preview `dpl_8KRTvim2uEqE9eAP39Wr6VBNRRk5` reached READY at `949cfbdae5918cd198fe92c53ce4a023f4a90156`. Fresh hosted checks confirm homepage, robots, Markdown, LLM directory and IndexNow manifest return 200, the unknown route returns 404, all sampled responses include noindex/nofollow/noarchive, and preview HTML contains no Google Analytics loader. All 136 hosted fingerprints match the final local build. Evidence: [final hosted audit](renovation/final-hosted-audit.json).
- Completed browser checks cover menu/skip navigation, native form validation, calendar loading, consultation focus transfer, Insights search/filter/reset/reload, article contents jumps, glossary related-term recovery, founder-popup Escape/focus, keyboard model controls, the optional arcade's native controls, Tim's page and custom 404. No site console errors were observed; extension-only metadata errors were excluded. Full scope and source revisions: [browser QA](renovation/BROWSER_QA.md).
- Captured the final homepage, services and consultation views at the same 1348 × 926 desktop capture size as the originals. [Before-and-after comparisons](renovation/COMPARISON.md) contain all six screenshots. The original network motif, logos, palette, illustrations and portrait assets remain.
- Final read-only checks confirm `main` remains `6b28fa131298eeb0be8ada92c1099104ffd777c1`; both production aliases remain on `dpl_G5VxnRvsrK1jXERxJhKw529cM46s`; www retains its 308 redirect to the apex. Existing Vercel authentication protection remains enabled. No production settings were changed.
- No unresolved implementation finding remains from the completed audits. Real mobile-device rendering, a full accessibility certification and end-to-end email delivery are explicitly outside completed validation; the available browser has no viewport control and QA sends no real inquiries, subscriptions or bookings. No performance, conversion or ranking gain is claimed as measured.

## Commit milestones

### Owner review and visual expansion — December 13, 2026

- Owner feedback: the first pass looked too similar to the original and the lighter buttons drifted toward yellow. The aesthetic upgrade must be substantial while retaining the actual logo, wordmark, and original burnt copper-orange / charcoal identity.
- Three static image concepts were delivered for comparison. They are design studies, not website implementations. The owner explicitly rejected making the attorney's face the main visual focus.
- Current direction: a distinctive architectural copper network hero, stronger contemporary typography and section composition, an interactive five-practice service explorer, restrained coordinated motion, and editorial content presentation. No portrait in the homepage hero; use the real portrait in a supporting About context. Do not invent claims, clients, testimonials, outcomes, or credentials.
- Lovable workspace access is confirmed. Created an isolated, **unpublished** frontend visual study: [Vertalis visual study](https://lovable.dev/projects/7ef386e3-0fa9-49ff-9fa8-b055c2036c37). Project ID: `7ef386e3-0fa9-49ff-9fa8-b055c2036c37`. Workspace ID: `b2b05656bf791bf31216`. Initial agent message: `umsg_01m9s1p6jteny9vxmsq850gtcc`.
- The Lovable study is not a migration or a replacement for the existing site. It has no production domain, GitHub connection, database, authentication feature, live form submission, or production analytics authorized. Initial project metadata reports `is_published: false` and workspace editor visibility. The brief requires noindex metadata and a disallowing robots file; verify implementation before representing those controls as tested.
- All changes to the existing website remain on `renovation/vertalis-2026-12`. The working Next.js technical foundation and production branch are untouched by visual prototyping.
- Prototype is complete at Lovable commit `862b4bf0561801b345e0dbf7bebf99372a043346` (initial design: `b25274eb39d8753798df953734a001e459176dfe`). [Open the account-protected prototype](https://id-preview--7ef386e3-0fa9-49ff-9fa8-b055c2036c37.lovable.app). This is a homepage design study; service, About, article and consultation links navigate to the existing website. It is not the final renovated Vercel preview.
- Design: large architectural charcoal/copper hero with animated drafting lines and pause control; original logo and wordmark; oversized modern heading with a restrained serif accent; five-practice explorer with coordinated layered artwork; mobile accordion; editorial approach, process, Insights and contact sections. No portraits or people on the homepage.
- Actual prototype screenshots: [desktop hero](renovation/screenshots/lovable-vertalis-desktop-hero.png), [desktop services](renovation/screenshots/lovable-vertalis-desktop-services.png), [mobile](renovation/screenshots/lovable-vertalis-mobile.png). Sizes: 1440 x 1000, 1440 x 1000 and 390 x 844. Captured at the initial design commit; subsequent interaction fixes leave the closed-menu design unchanged. Original exports remain in the Lovable project's Files under the corresponding filenames without the `lovable-` prefix. PNG signatures and local/GitHub blob hashes were verified.
- Independent source review confirmed noindex/nofollow/noarchive metadata, robots Disallow:/, no portrait or fabricated proof claims, and use of the original logo asset. Logo dimensions and byte count match the original; this is not binary hash verification. No GA/gtag/GTM code was found.
- Review found a mobile dialog remaining open after crossing the desktop breakpoint and duplicate SVG gradient IDs across mounted desktop/mobile detail views. Both source fixes were independently confirmed at `862b4bf`: close above 800px with focus restoration, global base portal positioning, and per-instance gradient IDs using React `useId`.
- Lovable reported successful build/types and its 1/1 routing test; desktop/mobile browser inspection; overflow checks at eight widths; keyboard service selection; menu/accordion behavior; pause/reduced-motion behavior; destination HTTP checks; and robots verification. Focused follow-up reported passing 800/801px and 390/1280px menu transitions, focus/scroll-lock restoration, unique SVG IDs with local references, console checks, and build/types/test. These are Lovable-agent results, not independently rerun root browser tests.
- Root inspected exported screenshots and independent source findings. The cloud browser reached the expected Lovable login screen; authentication was not bypassed or weakened. No independent root live-interaction or physical-device test is claimed.
- Project remains unpublished. Lovable rejected the agent's attempted private-publishing setting; it did not publish or change the eventual publishing audience. Existing Lovable platform analytics defaults were left unchanged, with no production GA added. No prototype HTTP X-Robots-Tag is established; retain the existing stronger Next.js/Vercel preview safeguards during integration.
- Porting: carry over the artwork, explorer and design while retaining Next.js navigation, skip link, consultation handlers, metadata and preview controls. Replace TanStack hooks and hosted assets appropriately and use relative internal routes. Scope the new styles: copying prototype global CSS wholesale would affect existing article/service headers, headings and lists.
- Remaining: visual feedback, integration on the dedicated website branch, affected validation, a fresh complete visual audit, and a new Vercel preview. Do not publish the Lovable study, migrate the production site, or merge to production. Explicit written production approval remains mandatory.

### Completed baseline milestones

- Phase 1: `ff040e1ee09d0e330dce67a488939d900a6b7522` — baseline documentation and preview safeguards.
- Phase 2: `a5d924f05191c12f9fb4949ef366a54fb5c1eec3` — shared design system, navigation, accessible page shell.
- Phase 3: `e66369f15f9bdeb9fdb9c51f851a8cafdc70e59f` — homepage conversion paths and consultation flow.
- Phase 4: `f3d48a37029517dc46af72fda648ce793d3ddde5` — service templates, content discovery and reading experience.
- Phase 5: `e36cb7b1d00aeaf57642b3a4462d77fef35c0a8b` — technical, API and dependency cleanup.
- Phase 6 implementation: `3e8dc90a813a112c45cff34cc605f548d3ae108a` — independent audit corrections and hosted-output compatibility.
- Phase 6 deployed-review corrections: `949cfbdae5918cd198fe92c53ce4a023f4a90156` — deterministic dates and synchronized Insights filters.
- Final preview evidence: the subsequent documentation-only milestone — final hosted/browser results, production verification and three screenshot pairs. Exact commit is recorded in Git history; it does not change application code.

The Git history is authoritative. Milestones are synchronized using the authenticated GitHub connector because this execution environment does not have Git CLI write authentication; source trees are verified identical before advancing the dedicated branch.

## Baseline audit and preview (before the expanded visual design)

- Preview: [open the tested deployment](https://vertalis-website-hoxvo5o76-timntbbs-projects.vercel.app).
- Exact implementation commit: `949cfbdae5918cd198fe92c53ce4a023f4a90156`.
- Vercel deployment: `dpl_8KRTvim2uEqE9eAP39Wr6VBNRRk5`, target preview, READY.
- The preview retains Vercel authentication. A temporary review-access URL is supplied privately in the delivery chat; the access token is intentionally omitted from this public repository. If it expires, use the owner's Vercel session or generate a fresh temporary review link without disabling protection.
- [Before-and-after screenshots](renovation/COMPARISON.md) · [Browser QA](renovation/BROWSER_QA.md) · [Hosted checks](renovation/final-hosted-audit.json) · [Full rendered/HTTP audit](renovation/final-audit.json).
- Final gates: preview build and TypeScript pass; ESLint zero errors/warnings; 69 JavaScript tests plus seven Python exporter tests pass; 138 rendered/HTTP routes with zero audit issues; SEO passes 136 pages, 119 article/glossary breadcrumb sets and five service entities; full dependency audit reports zero findings.
- Production is unchanged at the recorded baseline commit and deployment. The baseline preview remains available for comparison. The owner's requested aesthetic expansion (Phases 7–9) is now the active work; separate explicit written production approval is still required.

### After owner review

Apply requested refinements on this branch and repeat only the validation affected by the changes. Keep milestone commits and this log current. No merge, production promotion or publication is authorized by a successful preview or test run. If written production approval is later granted, build afresh for the production environment; do not promote this preview-built artifact, whose environment-specific output deliberately includes noindex and disables production analytics.

## Continuation instructions

1. Read this document and inspect `git status`, branch, and recent history before editing.
2. Verify the branch remains `renovation/vertalis-2026-12`; never continue on `main`.
3. Resume at the first incomplete phase. Keep completed improvements and avoid repeating verified work unless source changes invalidate a check.
4. Use the recorded Vercel project/team and a preview target only. Preserve authentication protection and non-indexing measures.
5. Update this document with exact tests, observed results, remaining tasks and any preview URL before pausing.
6. Never interpret approval of a routine phase or successful QA as permission to publish. Production requires separate explicit written user approval.


### Phase 8A — Approved design foundation

- Owner approved the Lovable aesthetic and explicitly requested it across every page. Insights must be its own page, not an extension/feed on the homepage. This approves visual implementation on the renovation branch; production approval remains withheld.
- Ported the original approved architectural asset into `public/design/structure.webp`, byte-identical SHA-256 `ab9315479237ce2d42aa20742e1124d5c7d640fef7d999435f626025eac42248`, 1440 x 1152, 262,712 bytes. No asset regeneration or external asset dependency.
- Shared foundation: DM Sans plus restrained Instrument Serif italic accents; original logo/copper retained; deeper copper actions, fine rules, squarer panels, wider editorial gutters and a reusable interior PageHero. Header/footer and consultation surfaces adopt the same system while retaining working navigation and form behavior.
- Gate: focused ESLint passed for the shared shell, PageHero and consultation changes. All 16 existing consultation behavior tests passed, including required fields, confirmed delivery, errors/retry, concurrent-submit guards and focus behavior. No real messages or bookings sent.
- Remaining Phase 8 work: homepage, five practices/service index, About, Insights hub/articles, glossary and utility templates; then integrated build/content/SEO/browser review and a new protected Vercel preview.


### Phase 8B — Sitewide architectural integration

- Foundation milestone on GitHub: `b6ba48fd4a61fcc25d78a7b8958b9def7e09bf3f`. The matching local source tree was verified before the dedicated branch advanced. Its protected Vercel preview reached READY; no production target was used.
- Ported the approved homepage into Next.js: original architectural artwork, large modern/serif-accent typography, accessible five-practice explorer, warm editorial approach/process section and architectural consultation close. No portraits, article feed, or Insights section appears on the homepage. Existing anchor destinations remain valid.
- Insights is a dedicated `/insights` destination with its own masthead, search, topic filters, featured article and complete archive. The shared navigation links directly to it. All 35 articles use the coordinated reading template, and all 84 glossary terms use the shared glossary template.
- The service index, all five practices, five About topics, Tim's biography, consultation, Connect, Terms/Privacy and 404 adopt the coordinated typography, charcoal/copper palette, artwork, fine rules and restrained panels. Original logos and all four real About photos remain.
- Shared maximum-width/gutter tokens align the homepage with the header, footer and interior pages. Warm editorial surfaces receive dark copper link/focus colors.
- Content checks: all 64 About paragraphs and 22 heading groups retained; original topic data and diagrams retained; Tim's normalized visible text, 13 links and four photos retained; service data unchanged. Authored Insights, contract articles, glossary definitions and legal text remain unchanged.
- Initial integrated gate: preview build and TypeScript passed; ESLint passed with no findings; 69 JavaScript behavior/safety tests and seven Python export tests passed; SEO checks passed 136 pages, 119 article/glossary breadcrumb sets and five service entities. The existing safety test's font mock was updated to match DM Sans/Instrument Serif so its unchanged noindex/analytics assertions continue to run.
- Initial built/HTTP audit: all 138 routes passed with zero issues in links/fragments, titles/descriptions, canonical targets, landmarks, text alternatives and response status. Evidence: `renovation/visual-site-audit.json`. Local Next server required explicit loopback hostname in this environment; no application change was necessary.
- Fresh independent source review corrections are complete: the Formation & Ownership source category maps to the correct filter; article category labels and related-service links use the same normalized categories; sticky rails no longer sit inside overflow scroll ancestors; the practice explorer transfers focus only when its active view becomes hidden at the responsive breakpoint; the SAFE prose inherits reading styles while its calculator remains byte-identical; related glossary gutters and the Connect wordmark match the shared design. Authored Insights text/string AST fingerprints are identical before and after the prose-class-only change.
- Remaining: validate those corrections, create the complete protected Vercel preview, perform live interface review, save representative screenshots and record final audit results. Production remains unchanged; explicit production approval is still required.

- Final source gate after corrections: preview build/types, full ESLint, all 69 JavaScript and seven Python tests, 136-page SEO check and fresh 138-route built/HTTP audit pass. Connect/date test imports were updated to load the shared wordmark/category dependencies; delivery/date assertions remain unchanged. All identified source findings are resolved. Live preview QA and screenshots remain the Phase 9 gate.


### Phase 9 — Live visual audit

- Complete sitewide implementation milestone: `ecc958b8ce714e7b6a2b63c0452f0c8dc4b23c53`. Vercel preview `dpl_FAoXh4cWMj2P4aoWuWxgHMq57cW2` reached READY on the dedicated branch. Source trees matched before synchronization. Production remained on the original main SHA/deployment.
- Root browser verified the actual architectural homepage/art loading, no homepage portrait or Insights feed, pause/resume control, keyboard practice selection and query/route synchronization, service detail navigation, and standalone Insights destination. Search for `operating agreement` returned three results and survived reload; Employees filter returned two results. The employee/contractor article displays Employees and links People & Operations. Article contents jumped below the header with the reading rail at 112px. Glossary search/disclosure/full-term navigation and the cream definition/About panels rendered correctly.
- Live navigation exposed a fixed-header overlap: after a route transition, the main began at viewport 0 and breadcrumbs at 68px, behind the 84px fixed header. Added a responsive header-height token and matching main scroll margin so route scrolling can account for the fixed header. Build/types, SEO and whitespace checks pass; hosted regression verification is next.
- Root captures remain desktop 1348 x 926, matching the baseline capture size. This browser has no viewport control. Do not represent mobile source/harness checks or the earlier Lovable prototype's mobile screenshots as mobile testing of the final Next.js implementation. The additional external Lovable QA request did not execute; project history confirmed no new QA run.


### Phase 9 completion

- Final application milestone: `8fd0136fd9baa7c0321b64346526518028461684`. The new preview reached READY with the correct branch/commit. Root verified the header-clearance correction on a real hub-to-article transition: main top 84px, breadcrumbs approximately 152px, scrollY 0. Existing contents anchors remain unobscured.
- Final desktop checks also verified skip-link focus, sticky Insights/topic reading rails, consultation required-field focus and mode switching, live Cal.com calendar loading, all four biography photographs, Connect required-email focus, legal/404 presentation and recovery, and the SAFE model's before/after interaction with separately styled prose. No site console errors observed; extension noise excluded.
- Hosted checks pass for HTML, Insights, robots, Markdown, llms directory, manifest and 404. All sampled responses carry noindex/nofollow/noarchive; robots disallows all paths; no production GA loader. All 136 hosted generated-content fingerprints match the final build.
- Captured six final desktop screenshots at 1348 x 926, including three before/after pairs and the standalone Insights library/article template. See the new visual comparison and QA documents linked above.
- Final read-only verification confirms main remains `6b28fa131298eeb0be8ada92c1099104ffd777c1`, production domains remain on `dpl_G5VxnRvsrK1jXERxJhKw529cM46s`, and Vercel authentication protection is unchanged.
- Current remaining work: owner exploration/refinements and separate production approval. Final-site mobile-device testing remains a disclosed validation limitation; no live delivery, full accessibility certification or measured SEO/conversion gain is claimed. No production merge, promotion, publication or settings change has occurred.

## Phase 10 — Service expansion, December 14, 2026

- Started at draft PR #15 head 26dd036c93bd0dd101aec685f2de9ddfacc5ec10. Verified the archived source tree against GitHub before applying changes. Reviewed the prior visual comparison and QA. Owner authorized the 25 existing matters as detail pages on renovation/vertalis-2026-12 only.
- Application commit 0608615acfe8ccb17e2088095e55cb389a9f8efd adds the nested service template, all 25 original guides, clickable practice listings and reciprocal paths to 32 Insights and 51 terms. The existing homepage and cinematic work were untouched. Existing production-only consultation tracking distinguishes service detail clicks by a fixed source label.
- [Research, intent and content gaps](renovation/SERVICE_RESEARCH.md) records qualitative search samples, scope decisions, legal references and future article priorities. No rankings, traffic or conversion gains inferred.
- Build, lint, 69 Node tests, seven AI export tests and IndexNow self-test passed. SEO checks covered 161 sitemap pages and 30 service entities. New checks validate rendered reciprocal links, Markdown, both LLM resources and manifest coverage. Local audit checked 163 rendered and HTTP routes with zero reported issues. A mismatched practice/service returned 404.
- Local headless Chromium checked all 25 detail pages at 320, 375 and 1280 CSS pixels for overflow. Reviewed MSA screenshots and corrected adjacent CTA spacing, then repeated checks. Physical device testing and full accessibility testing remain open.
- [Protected application preview](https://vertalis-website-b5g742vbf-timntbbs-projects.vercel.app/services) (dpl_RDDPVVNz4hAZAZKY67C2j2H3x2hn) reached READY. Authenticated GET samples of operating agreements HTML and Markdown, robots, llms.txt and IndexNow manifest returned 200 with noindex/nofollow/noarchive. Robots disallows all. Sample HTML omitted the GA loader. All 161 hosted fingerprints matched local output.
- Production verified at dpl_G5VxnRvsrK1jXERxJhKw529cM46s on 6b28fa131298eeb0be8ada92c1099104ffd777c1. No inquiry, scheduling submission, IndexNow notification, production change or merge. Owner copy review and separate authorization for any future fresh production build remain outstanding.

## Phase 11 — Common needs and answers, December 14, 2026

- Owner preferred the problem-oriented navigation of Vela Wood's commercial contracts page with more practical detail. Applied the direction across the 25 service pages on draft PR #15. Commit 31bfd54469b9caaf5d213e7b63c79362cab779a4 preserves the worked examples and adds three situations with concrete options per service and two visible questions with answers. Each offering now carries needs and questions arrays in offerings.json.
- [Protected contract review preview](https://vertalis-website-p6stfdja9-timntbbs-projects.vercel.app/services/contracts-transactions/contract-drafting-review) reached READY as dpl_72X7KbHBoUh6yvhPysjJSsM9DhW5. Verified 200 responses and indexing restrictions for HTML, Markdown and the IndexNow manifest. The HTML contained revised copy and omitted the production analytics loader. All 161 hosted fingerprints matched local output.
- Build, lint, 69 Node tests, seven export tests and SEO checks passed. Local audit reported zero issues across 163 HTTP routes. Checked all new situation and question text in the 25 Markdown files. Checked all 25 pages in Chromium for overflow at 320, 375 and 1280 CSS pixels and reviewed contract screenshots. Physical device review and owner approval for publication remain open. Production verified at 6b28fa131298eeb0be8ada92c1099104ffd777c1.

## Phase 12 — Consultation links within expandable answers

- 26f5bbdb02f18e3f81cefda280d063ab047c4ab2 makes all three common needs and both FAQs on each service page independently expandable. Native details and summary controls reveal the existing answer and a link to the consultation scheduler. The content remains server rendered.
- [Protected application preview](https://vertalis-website-fhovxnn9x-timntbbs-projects.vercel.app/services/contracts-transactions/contract-drafting-review#common-needs) reached READY (dpl_GmEqi8cNBmGU21reXfiQiERHu5u7). The sample HTML contained five disclosures and five nested scheduling links. HTML, Markdown and manifest returned 200 with noindex. All 161 fingerprints matched.
- Local build, lint, 76 tests, reciprocal link checks and 163-route audit passed. Tested all 125 disclosures at 375 and 1280 CSS pixels, checked overflow at 320, 375 and 1280, and verified keyboard operation on the contract page. Physical device testing and production approval remain open.

## Phase 13 — Contact links and more service FAQs

- 90b16b75ccdd1ada8cb3160908129b58b96a3ecf adds two service-specific FAQs to each of the 25 service pages, for four FAQs and three client situations per page. Prompts reflect common reader questions and are available in server-rendered HTML and Markdown.
- Each disclosure now ends with a Contact us link to the message view, matching the main Contact navigation. Verified navigation without submitting an inquiry.
- Build, lint, 76 tests, 163-route audit and all 25 Markdown copies passed. Checked all 175 disclosures at 375 and 1280 CSS pixels and page overflow at 320, 375 and 1280. [Application preview](https://vertalis-website-qmid6ld4v-timntbbs-projects.vercel.app/services/contracts-transactions/commercial-leases#questions-title).

## Phase 14 — Cinematic Skyline homepage

- Integrated the opening from Lovable's Cinematic Skyline project at 6790c33652e582ec97abe165da1fed083e2febf5 into the existing Next.js homepage. The Dallas footage and matching still are served as local site assets. The path uses the source project's rooftop tracking and frame timing. The centered composition uses the existing Vertalis headline and calls to action.
- The homepage retains the site navigation, practice explorer, consultation routes, and firm metadata. Reduced-motion visitors receive the still composition. Playback pauses when the scene leaves view or the tab is hidden, and visitors can pause or replay it.
- Build, lint, 76 tests, SEO checks and the 163-route local audit passed. Chromium checks covered 320, 390 and 1440 CSS pixels, playback, seeking, pause, replay, offscreen pause and reduced motion. Captured desktop and mobile-width screenshots. Physical devices remain untested.
- Application commit faf7ce7d259f262396bc55106c7c97d32b0e948b reached READY on [protected preview](https://vertalis-website-govv34404-timntbbs-projects.vercel.app/) (dpl_CtwTiZSMm9icu5n3YMqFzKuahTwK). Preview protection was enabled and noindex verified. Production remained on 6b28fa131298eeb0be8ada92c1099104ffd777c1.

## Phase 15 — Compact service navigation and consultation paths

- a4ac7040d1ec3199c551d40c601d7da5b847297d replaces large illustrated tiles with five copper architectural marks. The directory opens each practice to show the overview and all five service links. Practice and service pages pair the overview and primary scheduling link with relevant choices. Existing Contact us disclosures still open the message form.
- [Protected preview](https://vertalis-website-dbe7o9z9q-timntbbs-projects.vercel.app/services) dpl_AJB9vQDWpDecHxPk81idWhPKYPDt reached READY. Samples of all three service levels returned 200 with noindex, the booking route and no production GA loader. All 161 content fingerprints matched local output.
- At 390 × 900 in Chromium, collapsed main element heights in CSS pixels changed from 3483 to 699 on the directory, 6465 to 2446 on Contracts & Transactions and 3802 to 2437 on Contract Drafting & Review. The same viewport and route were used before and after. These measurements describe layout only.
- Lint, build, 76 tests, SEO checks and local 163-route audit passed. Verified navigation through to the schedule heading at widths 320, 390 and 1440, plus all seven disclosures per offering at 375 and 1280 and message navigation. No booking submitted. Physical device review and conversion measurements remain open. Production verified at 6b28fa131298eeb0be8ada92c1099104ffd777c1.

## Phase 16 — Services color balance

- Application commit 019718dc85d5a39098f8f9efb26a422780a0e952 uses the homepage warm white for the service directory, practice choices, related reading, common needs and FAQs. Charcoal frames introductions and consultation prompts. Copper marks links and controls. The approximate 60/35/5 direction varies by viewport and disclosure state. The homepage is unchanged.
- [Protected preview](https://vertalis-website-2eol3e97k-timntbbs-projects.vercel.app/services) (dpl_61yA6ivSTbqWPyMQo5esmGd7fQe4) reached READY. Verified Vercel protection, 200 responses, noindex, scheduling links and absence of the GA loader on samples of all three levels. All 161 hosted IndexNow fingerprints matched local output. Production remains at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Chromium checks covered 320, 375, 390, 1280 and 1440 CSS pixels. Verified the 175 expandable sections at 375 and 1280, keyboard behavior on Contract Drafting & Review, message navigation and scheduling without submissions. Copper #914013 on #f5f2ef has 6.39 to 1 contrast. Physical devices and conversion impact remain untested.

## Phase 17 — Five distinct practice areas

- bb856332025c0f75a428365d1967cedf60f0c7fc replaces the services directory sidebar with five numbered practice panels. Selecting one opens its overview and five service links beneath the row. Smaller screens use two columns with the fifth panel spanning both. The homepage and detail page layouts are unchanged.
- [Protected preview](https://vertalis-website-grs36ag02-timntbbs-projects.vercel.app/services) (dpl_A6TTupBb5kAB31HNAWEKgLgzM2zi) reached READY. Verified protection, noindex, HTTP 200, five disclosures, 30 Markdown list links and no production GA loader on the directory. Production remains at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Checked all five panels with keyboard input at ten Chromium widths from 320 to 1920 CSS pixels. Verified stable panel heights, link bounds, scheduling and message navigation without submitting forms. Physical device and conversion testing remain open.

## Phase 18 — Choosing services by business task

- 2f7367066eb7a61c567a287f81d8b561e2ab2c9d keeps five practice panels, adds short mobile examples and pairs each of the 25 service names with an owner’s task. Native disclosures retain server-rendered links. The selected panel stays visible when another row closes.
- [Protected preview](https://vertalis-website-abppcfhoq-timntbbs-projects.vercel.app/services) (dpl_Gvb3qbYiipnFAJVp3kcBoDx6ELz8) reached READY. Directory and Markdown returned 200 and noindex with updated text, five panels and 30 Markdown links. Verified preview protection, no production GA loader and production unchanged at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Tested panel bounds and keyboard interaction at ten widths from 320 to 1920, direct switching at four viewport sizes, plus scheduling and message navigation without submissions. Physical devices, user research and conversion measurements remain open.

## Phase 19 — Interior navigation and consultation paths

- a4c710a0b5732e0eb896a758aa390cd2a7d4ce12 consolidates consultation choices and the existing notice on warm white, shortens interior introductions, moves About section links up, and adds suggested Insights searches with focus transfer. Service detail pages link directly to analysis and questions. Shared closing prompts offer booking, messaging and email. Tim’s Outside General Counsel link opens the service page. Homepage components and production configuration are unchanged.
- [Protected preview](https://vertalis-website-2c4j0rg63-timntbbs-projects.vercel.app/services) (dpl_62J8gbP613AfXzh6hh2FjHipb4L1) reached READY. Six representative interior routes returned 200 with noindex and no GA loader. All 161 deployed IndexNow fingerprints matched local output. Vercel protection enabled. Production unchanged at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Chromium sampled eight pages/views at 320, 390, 820 and 1440 CSS pixels without horizontal overflow. At 390 × 900 the message heading moved from y=1008 to 602 and Insights search from y=730 to 484. These are layout measurements only.
- Checked suggested searches, switching contact modes, scheduling paths, all 175 service disclosures, keyboard navigation, reduced-motion section jumps, and biography routing. No submissions. Live third-party calendar availability, physical devices and conversion impact remain unverified.

## Phase 20 — Owner-focused service copy and larger click targets

- 50b5965bea48309f50622bbbe2363e36f5c88f8e features the owner’s statement on /services, with copper emphasis on “build, protect, and grow”. Revised How Vertalis helps across 25 services while retaining scope limits. Expanded directory links fill each cell. Answers reveal a solid copper Contact us link to the message form.
- [Protected preview](https://vertalis-website-k2t4zbn5z-timntbbs-projects.vercel.app/services) (dpl_CUuDwzaxdHpt6nHNTuCYiSstrp2e) reached READY. Verified protection, noindex and no GA loader on the directory and two offerings. All 161 IndexNow fingerprints matched. Production remains at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks, 163 local routes and all 25 revised Markdown exports passed. Checked nine points per directory link across 30 links at six widths from 320 to 1440 in Chromium. Clicked from a corner to Contract Drafting & Review and from a FAQ to the message form at each width. All 175 disclosures tested at 375 and 1280. No submissions. The full statement adds about 85 CSS pixels at 390 wide. Physical-device checks remain open.

## Phase 21 — A simpler contact page

- 1db3633398190024e2e97a729176acbbf588eee7 gives /consultation a warm light canvas, Tim’s small headshot and direct email, a single two-mode panel, three required fields, optional business details and a light calendar. Preserved entry URLs, form handling, disclosure, tracking and booking integration. A slow calendar highlights direct booking after seven seconds.
- [Message](https://vertalis-website-drbqxek8i-timntbbs-projects.vercel.app/consultation?view=message) and [schedule](https://vertalis-website-drbqxek8i-timntbbs-projects.vercel.app/consultation?view=schedule) protected preview dpl_AYhkyU5a8iwFEzQMoe4iSAdyHvKG reached READY. Verified protection, 200 responses, noindex, no production GA loader, Markdown and 161 matching IndexNow fingerprints. Production unchanged at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO and 163 local routes passed. Chromium at six widths from 320 to 1440 verified draft retention, keyboard switching, optional URL validation, direct booking link and no horizontal overflow. At 390 × 844 the name field began at 316 and the send button ended at 764 CSS pixels. Simulated an unavailable external script to exercise the slow path. No real submissions, live calendar availability checks or physical device tests. Conversion impact remains unmeasured.

## Phase 22 — Company spotlight

- 7eb17a7ee7f6d521b964ff6d836a8a97158b4544 uses the six supplied WebP logos unchanged. The owner identified the angular A as Auto Mastery. A copper rule draws across the section, followed by a looping glow and hover response beneath the homepage hero and Services directory. Contact has a compact static version. Names are included for assistive technology and in Markdown.
- [Protected preview](https://vertalis-website-i9r96xyus-timntbbs-projects.vercel.app/) (dpl_5JvQicV2DCRqTyo9HpwDg8o8ZZrs) reached READY. All three placements returned 200 with six image references, noindex and no production GA loader. All 161 IndexNow fingerprints matched local output. Production remains at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Chromium samples at 320–1440 CSS pixels covered image loading, keyboard pause/resume, offscreen pause, reduced motion, static Contact layout and skyline playback. Physical-device review remains open.

## Phase 23 — Shared header refinement

- 4214138b3028e18c75e59d24381c2e372ba7de7a keeps the logo, wordmark and header heights while centering desktop links, adding copper detailing and current-section feedback, and pairing practice icons with warm-white menus. Direct booking is available at phone widths with the menu closed.
- [Protected preview](https://vertalis-website-rjabnrac9-timntbbs-projects.vercel.app/) (dpl_9sRqGo8Y7rB46GWznSVtY9j9h3qE) reached READY. Confirmed Vercel protection, updated header, 200, noindex and no GA loader on home, services and contact. All 161 hosted IndexNow fingerprints matched. Production unchanged at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 automated tests, SEO and 163 local routes passed. Checked header and dropdown widths, keyboard opening, Tab and Escape at 11 Chromium widths from 320 to 1920. Verified outside click, breakpoint focus, desktop and mobile contact routing, skyline pause/replay, offscreen pause and reduced motion. No submissions. Physical devices untested.

## Phase 24 — Scroll reveals

- fcc0cbbd7d4becbe5756bea6c4a7e6b44417b5e0 introduces one-time IntersectionObserver and Web Animations API reveals for selected homepage, service, About, Insights and glossary content. Motion lasts 560 ms and uses 18px of vertical travel or 16px horizontally for biography images. Practice choices use opacity only with 80 ms staggering. Contact, the skyline and the company spotlight keep their own behavior.
- [Protected preview](https://vertalis-website-fmtbt9v15-timntbbs-projects.vercel.app/) (dpl_2ryw5xQvn8czMgkjf1uSrY1ghk49) reached READY. Verified protection, noindex, 200 responses and absence of production GA on home, Services and Insights. All 161 IndexNow fingerprints matched. Production remains at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Chromium at 390 and 1440 verified one-time playback, staggering, FAQ focus, live reduced-motion changes and contact exclusion. Checked no-JS service visibility, client navigation, supporting pages, skyline controls and contact paths. No submissions. Physical-device review remains open.

## Phase 25 — Slower scroll fades

- 2b815ac2573d8d53ad177c0a58b2267ccf0c6128 changes the easing, duration to 1,100 ms, stagger to 120 ms, and vertical movement to 10px. Offscreen editorial content begins fading after 80 ms. Practice summaries start at 35% opacity and keep their hit areas stationary.
- [Protected preview](https://vertalis-website-iq1300z47-timntbbs-projects.vercel.app/) (dpl_4SkefeCZr6w8heCqUKYYZaQQRRrg) reached READY. Home, Services and Insights returned 200 with noindex and no GA loader. Vercel protection enabled. Production unchanged at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Chromium scrolling at 450 CSS px/s at widths 390 and 1440 measured 64% opacity at ~567 ms on the homepage approach heading. Verified one-time playback, navigation, reduced motion, focus, no-JS visibility and contact paths. Build, lint, 76 tests, SEO checks and 163 local routes passed. Physical devices remain untested.

## Phase 26 — Homepage practice buttons

- a52d52c9b92fe70d27eeb2c2af8980a604efd54d gives all five Explore practice links a copper button, separated arrow and visible keyboard focus. Buttons span the panel’s inner width on phones up to 600px. Existing destinations and artwork preserved.
- [Protected preview](https://vertalis-website-mkqexxlcg-timntbbs-projects.vercel.app/#services) (dpl_A2KAiv6hGSK5t7d61DygWHJR9fXU) reached READY. Verified protection, noindex and no GA loader on homepage and Company & Ownership. Production unchanged at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Local Chromium verified each destination and nine points per button at 320, 360, 390, 768, 801, 1001, 1024 and 1440px. Corner clicks opened Disputes & Litigation at each width. Physical devices untested.

## Phase 27 — Selected Google reviews

- 1230abd5f990cc9c7765db6a2e49d822591c0af1 adds four owner-supplied five-star reviews between Approach and Consultation. Original wording and contributor links retained. Grant’s review expands after two sentences. Two columns stack on phones. No Google API, aggregate rating, widget or review schema.
- [Protected preview](https://vertalis-website-2jgk6tok9-timntbbs-projects.vercel.app/#reviews) (dpl_B5jzJUwfmYrC5dBH5G9s9EMBNovE) reached READY. Verified four names, noindex, preview authentication settings and no GA loader. Production unchanged at 6b28fa131298eeb0be8ada92c1099104ffd777c1.
- Build, lint, 76 tests, SEO checks and 163 local routes passed. Chromium checked links against supplied IDs, ratings, keyboard expansion, click collapse and horizontal fit at eight widths from 320 to 1440px. Physical devices untested. Confirm reviewer permission for named reuse before publication.

## Phase 28 — Reviews heading

- fc49ef4c6c3f690417f94477ec89c900babd206d replaces both introductory lines with “What others have to say about Vertalis.” and balances the heading on smaller screens. All reviews remain unchanged.
- [Protected preview](https://vertalis-website-2idz54w98-timntbbs-projects.vercel.app/#reviews) (dpl_LxxF8nYcsiTPepHcgvqfb3kFe9rs) verified with the new heading, noindex and no GA loader. Build and component lint passed. Chromium verified heading, links, ratings, disclosure and fit at eight widths from 320 to 1440px. Physical devices remain untested.

## Phase 29 — Centered reviews heading

- 084d2e4cbc2db12c026545bf8239ddd6d4f5cf5c centers only the reviews heading. Build passed. Chromium confirmed alignment and review behavior at eight widths from 320 to 1440px. [Protected preview](https://vertalis-website-cwfya3lnn-timntbbs-projects.vercel.app/#reviews) (dpl_7tfAsqfqs7xve4KMqHzG7RSRzLVC) returned 200 with noindex and no GA loader.

## Phase 30 — Google and AI search audit

- 51913eae8eedf09d9177ce0ffe90b0ab31b9c99b gives all 25 offerings distinct search descriptions, revises practice and Insight metadata, and replaces truncated definitions on 84 glossary pages with complete sentences. The homepage WebSite entity, attorney ProfilePage, contact page, service directory, practice relationships, author and publisher references now use the firm’s existing identity. The sitemap follows practice data. No review ratings, invented locations or unverified credentials were added.
- Eight Insights have exact publication days. Twenty-six give only a month, and the operating-agreement overview is undated. Retain the visible dates and use month precision in HTML when appropriate. Only known days appear in article date properties and sitemap lastmod. The single authored revision date is distinct from publication. Do not refresh dates on routine builds.
- f24d1aa00fea91b60f2cb081d9eded95c7a5f429 pairs HTML alternate links with canonical HTTP headers on Markdown copies. The directory includes service summaries. Exports separate linked cards, dates and reading times, remove duplicated controls and retain actual answers and attribution. Extended the built-site and SEO audits to check anchor reachability, source links, metadata, entity references, dates, FAQ text and exports.
- 5b053fd0ddd72cdb91ea0127bd3de3b52d61bd23 adds 43 direct links to official statutes and agency material across 20 Insights. Compared all 35 article exports before and after stripping just those links. Wording matched. Texas links open the relevant chapter and request a section highlight where supported. This check covers references and does not constitute substantive legal review.
- [Protected application preview](https://vertalis-website-f1km6ks9h-timntbbs-projects.vercel.app/) (dpl_7qDazNKZ35gdtSTAigrxxUmqtsXV) reached READY. Confirmed Vercel authentication configuration. Eight hosted samples returned 200 with noindex and without the GA loader, including the sitemap, robots exclusions, profile, service HTML, service and Insight Markdown, homepage and llms.txt. The hosted sitemap contains 161 pages. Production remains at 6b28fa131298eeb0be8ada92c1099104ffd777c1. No submission, merge, release or settings changes.
- Local production-equivalent and preview builds each passed check:seo and 329 HTTP checks. All 161 public pages reachable by standard anchors from home at depth 0 (1), 1 (16) or 2 (144). Checked missing routes including a mismatched practice and service pair. All 161 Markdown fingerprints and internal destinations verified. Lint, 69 Node tests, 10 Python export tests and offline IndexNow self-test passed. No-JS mobile Chromium opened all 100 service FAQs, checked answers and contact links and confirmed the article and glossary indexes. Seven representative pages also passed layout and canonical checks at 320, 390, 820 and 1440px. Physical devices untested.
- Outstanding measurement after separate publication approval and a fresh production build: inspect the live sitemap, sample URLs, Google indexing and generative AI inclusion settings in Search Console. Check crawler access through the live hosting layer. Compare queries, AI impressions, referrals and consultation events with the prior period. Search Console metrics were unavailable for this audit. No ranking, indexing or AI citation gain is established.
- References include [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [canonical HTTP headers](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [sitemap dates](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [OpenAI crawler controls](https://developers.openai.com/api/docs/bots). Keep Markdown as an additional access format. The canonical site remains usable without it.

## Phase 31 — Production release

- The owner explicitly approved publishing the reviewed renovation to vertalislegal.com and updating the sitemap. Release via PR #15 into main to trigger a fresh Vercel production build.
- Release checks cover the custom domain, all sitemap URLs, production robots and indexing headers, Markdown exports, and production-only analytics. Previous production revision 6b28fa131298eeb0be8ada92c1099104ffd777c1 is retained in Vercel deployment history.
- PR #15 merged as 270bd87b8976926aa178dec282a025449f6ddfc7. Fresh production deployment dpl_GmLYhdZmXTzCLhhZmZFo98VeZ5ev reached READY and served vertalislegal.com. The [live sitemap](https://vertalislegal.com/sitemap.xml) expanded from 136 to 161 URLs, including all 25 new service pages. A live audit verified HTTP 200, canonical URLs and indexability on all 161 pages. The live robots file advertises the sitemap and permits Google and AI search crawlers. The homepage includes the new reviews and production analytics. Markdown headers, llms.txt and the current IndexNow manifest were verified.

## Phase 32 — Homepage headline

- The owner approved changing the homepage headline to “Modern Legal for Growing Companies.” and deploying it to production. The existing line break, italic treatment and punctuation are preserved.
