> **Not legal advice; review with a licensed attorney in PR/US.** Based on the DevGio template `06_ip-assignment` (skill `us-pr-legal-ip`, as of 8 Dec 2026).
>
> Internal project: provider and client are the same person. Sample prepared to document the process.

# Copyright and IP: self-assignment note

Date: 2026-12-09 · Project: Portfolio website redesign v5 (DevGio) · Agreement dated 2026-12-09 · Receipt RCT-2026-0001-INT ($0.00)

**Author and owner:** Geovany Cardoza, doing business as DevGio, Philadelphia, PA.

1. **No transfer.** The author and the client are the same person. Copyright in the works in Schedule A arose with the author when they were created and **stays with Geovany Cardoza**. Nothing is assigned, and no signed transfer under 17 U.S.C. §204(a) is needed. Using "DevGio" as a trade name does not create a separate owner. If the owner later forms a company (for example an LLC) and wants it to own the works, a real signed assignment from Geovany Cardoza to that company is needed then.
2. **Developer Materials.** Reusable code, components and know-how stay with the same owner.
3. **Third-party materials (Schedule B)** are not owned by the author. They stay under their own licenses, which the owner follows.
4. **Moral rights.** No Pennsylvania moral-rights law applies to websites or logos. Puerto Rico Act 55-2012 does not apply to this internal Pennsylvania project.
5. **Trademark note.** Copyright covers the logo artwork. Rights in the name and mark "DevGio" come from use in commerce. The name has **not been cleared** (`docs/brand/licensing-check.md`): a USPTO search (classes 42, 35, 9), PA and PR Department of State searches and an attorney opinion are open items.
6. **Images.** The owner's photo shows the owner (no model release needed). Some brand graphics may be AI-assisted; purely AI-generated material may have limited US copyright protection. The owner records the tool, plan and date for each image and keeps the originals.

## Schedule A: Works
Website design and source code of the portfolio on branch `redesign-v5` (github.com/Geovany87/geovany-portfolio); DevGio logo artwork and brand files (`public/brand/`, `docs/brand/`); site text in English and Spanish (`src/content/en.js`, `src/content/es.js`). Full file list with SHA-256 hashes: see the manifest named in `07-certificate-of-authorship.md`, generated at delivery.

## Schedule B: Third-party licenses (not owned by the author)

| Item | Version in use | License | What the license asks |
|---|---|---|---|
| Outfit (via `@fontsource-variable/outfit`) | 5.3.1 | SIL Open Font License 1.1 | Commercial use and self-hosting allowed; keep the license with the font files; do not sell the font by itself |
| Instrument Sans (via `@fontsource-variable/instrument-sans`) | 5.3.0 | SIL Open Font License 1.1 | Same as above |
| three.js | 0.187.0 | MIT | Keep the copyright and license notice with copies |
| React and React DOM | 19.3.1 | MIT | Keep the notice |
| React Router (`react-router-dom`) | 7.18.7 | MIT | Keep the notice |
| Motion | 15.0.1 | MIT | Keep the notice |
| Dev tools (Vite, Vitest, ESLint, Testing Library) | see `package.json` | MIT (build and test only, not shipped in the site) | Keep the notice if redistributed |

Versions were read from the installed `node_modules` on 2026-12-09.

Open item: `package.json` lists `@fontsource-variable/bricolage-grotesque` and `src/index.css` names "Bricolage Grotesque Variable" as the display font, but the package is not installed and `src/main.jsx` does not import it. If it ships, add it here (Bricolage Grotesque is published under the SIL OFL 1.1; confirm from the package before delivery). If not, remove it from `package.json` and the CSS.

Owner: ____________________ (to be signed) Geovany Cardoza Date: ______
