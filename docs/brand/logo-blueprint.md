# DevGio Logo Design Blueprint (v5)

Source of truth: `src/components/Logo.jsx`, `public/brand/logo.svg`, `public/brand/logo-dots.svg`. This documents the existing mark and does not change it.

One stroke on a 3 x 3 grid draws a G. Its first three sides form a C (for Cardoza). Path: `M38 10H10v28h28V24H24`, viewBox 48 x 48, round caps and joins. The stroke ends on the centre point, which carries the accent dot.

## Logo Design Blueprint

| Item | Specification |
|---|---|
| Type and why | Combination mark: abstract G symbol plus the "DevGio" wordmark. The name is short enough for a wordmark, and the symbol works alone as favicon and avatar. |
| Grid | 12 x 12 modules. The 48-unit viewBox divided by 12 gives 4 units per module. |
| Grid mapping | Nodes sit at 10, 24 and 38 units. 10 is the middle of module 3, 24 is the line between modules 6 and 7, and 38 is the middle of module 10 (modules counted from 1). Node pitch is 14 units (3.5 modules). The stroke's outer edge spans 7 to 41, so the artwork is 8.5 modules wide with a 1.75 module margin inside the viewBox. |
| Stroke / radius / angles | Solid: stroke 6 units (1.5 modules), round cap radius 3 units (0.75 module). Node version: stroke 1.6, node r 3, centre node r 4.2. All turns are 90 degrees, so no 15/30/45/60 angles are used. |
| Optical corrections | The solid centre dot is r 5.2, which is 2.2 units larger than the stroke's half-width on each side, so it reads as a node. The node version's centre is r 4.2 against r 3 for the others. No overshoot or centre shift is applied. These come from the source files and were not re-tested by eye. |
| Clear space | 2 modules (8 units) on every side, measured from the outer stroke edge. The gap between mark and wordmark is also 2 modules. |
| Minimum size | Solid mark: 16 px digital (stroke is 2 px), 12 mm print. Node version: 64 px digital, 20 mm print. Lockup: proposed 24 px mark height (8 mm), untested. |
| Typeface | Outfit semibold (600), SIL Open Font License 1.1. Logo use is allowed. Keep the OFL file with the source. |
| Lockups | Horizontal and mark only. No stacked lockup is defined. |

## Colour tokens and contrast

Contrast uses WCAG relative luminance, which I calculated by hand. Recheck in a tool before sign-off. The CMYK values are naive conversions and OKLCH values are approximate (about +/-0.01). Get a printer proof before relying on either.

| Token | HEX | RGB | CMYK | OKLCH | Role |
|---|---|---|---|---|---|
| paper | #F4F5F1 | 244 245 241 | 0 0 2 4 | 0.968 0.005 118 | Light background |
| ink | #0E1B3D | 14 27 61 | 77 56 0 76 | 0.233 0.068 266 | Text and mark on light |
| ink-deep | #091330 | 9 19 48 | 81 60 0 81 | 0.197 0.060 267 | Dark background |
| signal | #3048E0 | 48 72 224 | 79 68 0 12 | 0.492 0.229 269 | Accent on light |
| signal-ink | #8C9CFF | 140 156 255 | 45 39 0 0 | 0.722 0.145 275 | Accent on dark |
| glow | #5B73FF | 91 115 255 | 64 55 0 0 | 0.614 0.208 272 | 3D light only, never text |
| slate | #4D566A | 77 86 106 | 27 19 0 58 | 0.453 0.035 265 | Secondary text |

| Pair | Ratio | Result |
|---|---|---|
| ink on paper | 15.4:1 | Pass (text and graphics) |
| paper on ink-deep | 16.7:1 | Pass |
| signal on paper | 6.1:1 | Pass (text, 4.5:1) |
| signal-ink on ink | 6.7:1 | Pass |
| signal-ink on ink-deep | 7.3:1 | Pass |
| slate on paper | 6.7:1 | Pass |
| signal on ink-deep | 2.7:1 | Fail. Do not use. |
| signal-ink on paper | 2.3:1 | Fail. Do not use. |
| glow on ink | 4.3:1 | Graphics only, not text. |

## Monochrome versions

| Version | Colours | Notes |
|---|---|---|
| Positive | ink #0E1B3D on paper #F4F5F1 (15.4:1) | Default. The centre dot is signal. |
| Reversed | paper #F4F5F1 on ink #0E1B3D (15.4:1) | The centre dot is signal-ink. |
| One-colour signal | signal #3048E0 on paper (6.1:1) | The dot merges into the stroke and reads as a rounded end. That is expected. |
| Fax / stamp | #000000 on #FFFFFF | One colour only. Keep the wordmark outlined. |

## Do and don't

Do:
- Use the supplied SVGs and scale them in proportion.
- Keep the 2 module clear space.
- Use the node version only at large sizes.
- Put the mark on flat ink, ink-deep or paper.

Don't:
- Stretch, rotate, outline, or add shadows, gradients or glow to the 2D mark.
- Recolour the stroke outside the tokens above.
- Put the mark on photos or busy backgrounds.
- Use signal on dark backgrounds or signal-ink on light ones.
- Set the wordmark in any other font or weight.
- Use glow for text.

## Exports

Files that exist now:
- `public/brand/`: `logo.svg` (solid, ink), `logo-light.svg` (solid, paper), `logo-dots.svg` (node), `icon.svg` (app tile), `logo-1024.png`, `logo-dots-1024.png`, `icon-512.png`.
- `public/`: `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-48.png`, `icon-96.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `og-image.jpg`, `site.webmanifest`.

Gaps found (not fixed here):
- `logo-light.svg`, `icon.svg` and `favicon.svg` use older colours (#F3F4F1, #6F86FF). v5 uses #F4F5F1 and #8C9CFF.
- The tile icons use their own geometry (path 12 to 36, stroke 5.5, dot r 4.8, tile radius 11).
- SVGs use live strokes, not outlines. Outline them for print.
- No lockup file, PDF, EPS or 2x/3x PNGs exist yet.
- The PNGs, ICO and manifest were not opened or checked.

## 3D version (note)

The nodes become spheres at the same grid coordinates (10, 24, 38), with the same r 3 to r 4.2 proportions. The stroke becomes a tube along the same path, with round ends. The centre node is the light source and uses glow #5B73FF. It lights the other spheres and tubes. Use it for hero and motion only. The 2D mark stays the master for small sizes, print and favicons.
