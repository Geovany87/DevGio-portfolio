> Internal project: provider and client are the same person. Sample prepared to document the process.

# Scope of Work SOW-2026-0001-INT: Portfolio website redesign v5 (DevGio)

Attached to and part of the Services Agreement dated 2026-12-09 between DevGio, Geovany Cardoza ("Developer"), and Geovany Cardoza ("Client"). Estimate: EST-2026-0001-INT, Recommended option.

## 1. Goals
One site for two readers. Small-business owners in Philadelphia and Puerto Rico see what DevGio makes, how a project goes and real client work, then write in. Employers see background, stack and credentials. Both find their path on the first screen, in English or Spanish.

## 2. Deliverables and acceptance criteria

| # | Deliverable | Acceptance criteria (how it is checked) |
|---|---|---|
| D1 | Bilingual site, React 19 + Vite | Every page exists in English at `/` and Spanish at `/es`; language switcher on every page; `hreflang` links present. `src/content/content.test.js` passes (EN and ES content have the same keys, list lengths and types, no empty strings). |
| D2 | Prerendered static pages | `npm run build` writes static HTML for every route in both languages (home, portfolio, each case study, contact, resume); page text is readable with JavaScript off. |
| D3 | Three.js 3D DevGio logo hero | Mark assembles in 3D in the hero; loaded lazily; pauses when offscreen or the tab is hidden; visible pause button (WCAG 2.2.2); still SVG shown for `prefers-reduced-motion` and when WebGL is missing. |
| D4 | Services catalog | 9 services in 3 groups (Build: websites, web apps and SaaS, online ordering and stores, AI assistants and automation; Brand and media: logos and brand identity, video editing, print and social graphics; Grow and support: search and Google presence, IT support and networks), in both languages. |
| D5 | Case studies | Portfolio list and one page per project in `src/utils/data.js` (currently 5: maris, blooming, blessed, devgio-agentkit, portfolio), each with summary, goal, what was built, media and links. |
| D6 | Contact form (mailto) | Form validates required fields and opens the visitor's email app with the message filled in; no server, no stored data. Form test (`src/pages/Contact.test.jsx`) passes. |
| D7 | Resume page | Resume page in both languages with a link to `public/Geovany-Cardoza-Resume.pdf`. |
| D8 | Brand palette and logo blueprint | `docs/brand/logo-blueprint.md` (12 x 12 construction, clear space, minimum sizes, colour tokens with contrast ratios) and `docs/brand/licensing-check.md` exist. |
| D9 | Accessibility, WCAG 2.2 AA target | Text contrast at least 4.5:1 (3:1 for large text and UI parts); keyboard reaches every control with a visible focus; targets at least 24 x 24 CSS px; no content lost at 320 px width; accessibility review findings fixed or listed. |
| D10 | Tests and CI | `npm run check` (lint, Vitest tests, build with prerender) passes locally; `.github/workflows/ci.yml` runs lint, tests and build on pull requests. |
| D11 | Client document package | Files `00` to `08` in `docs/client-package/`, with the SHA-256 manifest generated at delivery. |

Quality bar: mobile-first; checked at 1440 px desktop and 390 px phone, in English and Spanish, with and without reduced motion.

## 3. Client provides
Profile photo, brand inputs (DevGio mark on a 3 x 3 grid, palette direction, brand lines), project facts and screenshots, and timely review.

## 4. Milestones

| Milestone | Target date | Acceptance |
|---|---|---|
| Kick-off and plan (`docs/redesign-v5/plan.md`) | 2026-12-09 | Plan approved by the owner |
| Brand blueprint and licensing check | 2026-12-09 | Files in `docs/brand/` |
| Build on branch `redesign-v5` | December 2026 | `npm run check` passes |
| Review (accessibility, code quality) | December 2026 | Findings fixed or listed |
| Handoff | At delivery | `08-handoff-and-acceptance.md` signed |

## 5. Revisions and change orders
Two review rounds per phase. New pages or features need a written change order.

## 6. Out of scope
Hosting fees, domain purchase, merging to `main` and deploying to production. These need the owner's separate approval.

## 7. Third-party items
Fonts and open-source libraries stay under their own licenses (see `06-ip-assignment.md`, Schedule B).

Approved: ____________________ (to be signed) Geovany Cardoza Date: ______
