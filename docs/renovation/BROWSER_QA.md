# Final browser QA

Reviewed December 13, 2026 (America/Chicago). The cloud browser provided desktop interaction and screenshot capture; it did not expose a supported viewport-emulation control. All actions were read-only interface checks or local field edits except navigation. No real contact request, subscription or booking was submitted.

## Deployed revisions

- Final implementation: `949cfbdae5918cd198fe92c53ce4a023f4a90156`, READY deployment `dpl_8KRTvim2uEqE9eAP39Wr6VBNRRk5`, [preview](https://vertalis-website-hoxvo5o76-timntbbs-projects.vercel.app).
- Immediately preceding final-audit revision: `3e8dc90a813a112c45cff34cc605f548d3ae108a`, READY deployment `dpl_FC5y72uxvxhQk156PQL16YHPYN6D`. The final revision changes deterministic date metadata and Insights history synchronization; unchanged interactive controls below were tested on that preceding revision.
- Earlier phase checks remain recorded in [the project log](../RENOVATION.md). They were retained where later changes did not invalidate the specific observed behavior.

## Verified interactions

| Area | Observed result | Evidence revision |
| --- | --- | --- |
| Final preview and captures | Home, Services and Consultation load; final screenshots saved at 1348 × 926. Actual logos, network motif, artwork and copper/charcoal palette remain. | Final implementation |
| Insights topic/reset | Employees selects its query parameter and returns two results. Articles & guides resets to `/insights`, selects All Insights and restores all 35 articles. | Final implementation |
| Insights query persistence | “red flags” returns one result; reloading preserves the query and result. | Final implementation |
| Tim biography | One main landmark; no observed desktop horizontal overflow; primary portrait loaded; three below-fold photos retain lazy loading and alternative text. | Final implementation |
| Unknown route | Branded 404 includes main/skip target and useful recovery links. | Final implementation |
| Consultation mode focus | Activating the in-panel available-times link by Enter switches to scheduling and transfers focus to its persistent mode button. The return message link performs the corresponding focus transfer. | Preceding final-audit revision |
| Calendar | Real December availability loads in the existing Cal.com embed. No date/time was booked. | Preceding final-audit revision |
| Founder diagram | Tab into the IP popup preserves focus beyond its dismissal timer; Escape closes it and returns focus to the originating control without immediately reopening it. | Preceding final-audit revision |
| Capital model | Before/After controls work with the keyboard and expose the selected state; displayed labels update. Existing calculation logic remains unchanged. | Preceding final-audit revision |
| Terms / optional arcade | Legal text appears first; arcade is initially collapsed. After expanding, Start and Pause respond to Enter, and Resume responds to Space. | Preceding final-audit revision |
| Article contents | Enter follows an actual heading anchor; the settled heading top is about 112px below the viewport edge, clear of the 84px header. Cross-article navigation creates a fresh contents list. | Final-audit and earlier phase checks |
| Header and skip navigation | About opens on first click; Escape closes and returns focus. Skip link focuses MAIN#main-content. Contact opens the direct message view. | Earlier phase preview checks |
| Native form validation | Empty submit focuses the required name field; malformed email triggers native typeMismatch; optional details expand. | Earlier phase preview checks |
| Content search and recovery | “operating agreement” returns three Insights; empty results have a working clear action. Glossary “personal guarantee” returns two terms; following Piercing the Corporate Veil restores all 84 terms, opens the matching definition and updates its hash. | Earlier phase preview checks |

No site JavaScript errors were observed during these checks. Captured Chrome-extension metadata errors were excluded because their source was the browser extension, not the site. One earlier automation click targeted a gap within a wrapped link; native keyboard activation followed the link correctly. The observed Insights reset bug was fixed and rechecked on the final revision.

## Automated and hosted evidence

- `npm test`: **69 JavaScript tests pass**, including client pending/success/failure recovery and actual API handlers with mocked providers.
- `npm run test:ai`: **seven Python exporter tests pass**.
- Final preview build, TypeScript, full ESLint (zero warnings), whitespace and SEO checks pass.
- [Full rendered/local HTTP audit](final-audit.json): 136 sitemap pages, 138 rendered pages and 138 GET checks, zero issues. The two additional pages are Connect and the custom 404; status results are 137 successful pages and the expected 404.
- [Hosted audit](final-hosted-audit.json): final Vercel preview serves HTML, Markdown, robots, LLM directory and manifest correctly; unknown route returns 404. Sampled responses all carry noindex/nofollow/noarchive. Robots disallows all paths, HTML adds noindex metadata, and production analytics is absent.
- All 136 hosted generated-content fingerprints match the final local build.
- [Dependency audit](phase-5-dependency-audit.json): zero reported findings at validation time; dependencies were unchanged afterward.
- Final read-only GitHub/Vercel checks confirm the original production commit, both original production aliases, the existing www redirect and unchanged preview authentication protection.

## Validation boundaries and next step

Mobile layout received source/breakpoint review, not actual device or emulated viewport testing. Basic structural/accessibility checks and keyboard interactions passed; this is not a full WCAG certification or an exhaustive assistive-technology review. Existing email configuration targets include preview, but no real provider delivery or booking confirmation was generated. Performance, conversion and ranking gains were not measured.

No unresolved implementation finding remains from the completed audits. The owner can now review the preview and request refinements. Production merge, promotion or publication requires separate explicit written approval. A later authorized release must use a fresh production-environment build rather than promoting this preview-built output.
