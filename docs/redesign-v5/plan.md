# Redesign v5: the DevGio blueprint

Branch `redesign-v5` (worktree `.worktrees/redesign-v5`), started from `redesign-v4` so the routing, bilingual
content, prerender, tests and CI carry over. The visual layer is rebuilt: palette, type, layout, hero and 3D.

## Purpose (unchanged)
One site, two readers. Small-business owners (Philadelphia and Puerto Rico) need to see what I make, how a
project goes and real client work, then write to me. Employers need my background, stack and credentials.
Both must find their path in the first screen, in English or Spanish.

## Brand inputs (from the owner, 2026-12-09)
- DevGio mark: a G drawn on a 3 x 3 grid with the centre point in signal blue. Solid version for small sizes,
  node version (8 nodes joined by a line, glowing centre) for large sizes.
- Blueprint grid behind everything, navy and off-white, one blue accent, geometric sans (Outfit-like).
- New profile photo (navy blazer, grey backdrop).
- Lines used in the graphics: "Build once. Run it yourself.", "Websites small businesses run themselves."

## Design plan
| Token | Value | Use |
|---|---|---|
| paper | #F4F5F1 | reading sections |
| ink | #0E1B3D | bands, text on paper |
| ink-deep | #091330 | hero and footer depth |
| signal | #3048E0 | accent on paper (6.1:1 on paper) |
| signal-ink | #8C9CFF | accent text on ink (6.7:1) |
| glow | #5B73FF | 3D light only, never text |
| slate | #4D566A | secondary text on paper (6.7:1) |
| grid | ink 6% on paper, signal-ink 9% on ink | the construction grid |

- Type: Outfit (display, matches the brand graphics), Instrument Sans (reading). Sentence case, no all-caps labels.
- Layout: the construction grid is visible and real: the page's 12 columns are the faint lines behind it,
  so content visibly sits on the grid the logo is drawn on. Left-aligned throughout.
- The one bold thing: the hero, where the DevGio mark assembles itself in 3D from scattered points, sits on
  a perspective blueprint floor, follows the pointer and comes apart as you scroll. Everything else is quiet.
- Real face early: the new photo sits beside the name in the hero, so a business owner sees a person, not an agency.

### Checked against the generic defaults
- Navy plus one blue accent is close to the "dark page, one bright accent" default, but it is the owner's brand
  (the brief wins). The grid lines, Outfit and the 3D mark make it specific to DevGio.
- Hairline grid could drift into the "broadsheet" default, so cards and photos keep a radius and the grid stays faint.
- No eyebrow labels in capitals, no middle-dot meta strings, no arrows appended to buttons.

## Tasks
1. Brand: 12 x 12 logo blueprint and palette with contrast (agent `logo-design-blueprint`), licensing check
   for Outfit, Three.js, the photo and the DevGio name (agent `licensing-rights-check`). Output in `docs/brand/`.
2. Assets: profile photo to WebP (480 and 960), og-image 1200 x 630 from the owner's landscape graphic.
3. `LogoScene.jsx`: Three.js mark (nodes, glowing tubes, centre glow sprite, assembling particles, blueprint
   floor), lazy-loaded, DPR <= 2, pauses offscreen and when hidden, pause button (WCAG 2.2.2), a still SVG for
   reduced motion and when WebGL is missing. Footer uses a compact variant.
4. Styles rebuilt on the tokens above; hero, services, process, work, employer path, case study, footer.
5. Copy: hero and footer lines from the brand graphics, in English and Spanish.
6. Gates: `npm run check`, screenshots desktop 1440 and phone 390 (EN and ES, reduced motion),
   accessibility and code-quality review agents, fixes, push after each step.

## Not in scope without the owner's OK
Merging to `main`, deploying, buying a domain, using any account credentials.
