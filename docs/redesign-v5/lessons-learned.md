# What I learned building v5

Project: portfolio redesign v5 (the DevGio blueprint), 2026-12-09. Run as if it were a client job:
director plan, research, specialist agents, build in a worktree, review gate, documents, delivery.

## How the work was run
| Step | Who | Output |
|---|---|---|
| Plan | director (main session) | `docs/redesign-v5/plan.md`: purpose, tokens, layout, tasks, what needs the owner's OK |
| Research | earlier note `research_notes/design/2026-12-09_premium-cinematic-portfolio.md` | pause control, `@supports` for scroll timelines, LCP stays as HTML text, DPR <= 2 |
| Brand | `devgio-agentkit:logo-design-blueprint` | `docs/brand/logo-blueprint.md`: 12 x 12 grid, clear space, sizes, colours with contrast |
| Rights | `devgio-agentkit:licensing-rights-check` | `docs/brand/licensing-check.md`, `THIRD-PARTY-LICENSES.md` |
| Paperwork | `documentation-engineer` with the `client-documents-standard` skill | `docs/client-package/` (estimate to handoff) |
| Build | main session, worktree `.worktrees/redesign-v5`, branch `redesign-v5` | LogoScene, styles, copy, assets |
| Review | `devgio-agentkit:frontend-a11y-verifier`, `devgio-agentkit:code-quality-reviewer` | findings fixed before delivery |

## Technical lessons
1. **A logo built on a grid is easy to make 3D.** The SVG path `M38 10H10v28h28V24H24` maps to grid points
   -1 / 0 / 1. Points become spheres, the stroke becomes a beam of points, and the centre is the light. No 3D
   modelling tool was needed; the brand's own geometry is the model.
2. **Shaded spheres without meshes.** Each node is a single point; the fragment shader turns the point's disc
   into a normal (`vec3(c.x, -c.y, sqrt(1 - r²))`) and lights it. One draw call for all nine nodes, and the
   Three.js bundle stays small because only Points, LineSegments and ShaderMaterial are imported.
3. **Glow without post-processing.** Additive blending of soft points gives a bloom look at a fraction of the
   cost of a bloom pass, which matters on the phones small-business customers use.
4. **Motion has to earn its place and be stoppable.** The hero mark loops, so it has a pause button that is
   remembered (WCAG 2.2.2). The footer mark assembles once and rests, so it needs none. Reduced motion shows
   the SVG mark; no WebGL shows the SVG mark.
5. **The "flaky" test run was not flaky.** Vitest failed with "failed to find the current suite" whenever the
   shell's working directory started with a lower-case `c:\`: Node loaded two copies of Vitest under two path
   spellings. Pinning the Vite root to an upper-case drive letter fixed it for good. Retrying had hidden the
   real cause for a whole version.
6. **Screenshot tooling decides what you can see.** Headless Chrome windows taller than the page stretch
   `100svh` heroes, and CLI screenshots of iframes fail. A 60-line script that talks to Chrome over the
   DevTools protocol (Node's built-in WebSocket) gave real phone emulation, reduced-motion emulation, a
   scroll-through full-page capture and WebGL via SwiftShader, without installing Playwright.
7. **Measure, don't assume.** The phone header is two rows (106 px), not the 64 px token; anchor targets were
   landing under it. Measured in the browser, fixed with a responsive token, measured again (lands at 122 px).

## Design lessons
- The owner's brand graphics already had a system (grid, navy, one blue, geometric type). The best move was to
  make the website the same system rather than invent a new look: the construction grid behind every page is
  the grid the logo is drawn on.
- A real face early (the photo next to the name in the hero) matters more to a small-business owner than any
  effect; the 3D mark says "I build things", the photo says "you will talk to me".
- Short headlines carry big type. "Websites small businesses run themselves." fits three lines at 6 rem; the
  long v4 sentence needed five.

## Business lessons
- Treating my own site as a client job surfaced real open items a client would ask about: the "DevGio" name has
  not been searched (USPTO, PA, PR), the origin of the AI-made graphics should be recorded, and each client must
  allow their site to be shown in the portfolio.
- Money documents for an internal project must say so at the top. A $0.00 invoice and receipt, clearly marked,
  document the process without pretending a payment happened.
- Estimated value of this scope at the Recommended option: 136 hours, $8,840 at the Puerto Rico rate or
  $14,960 at the US mainland rate (see `docs/client-package/01-estimate.md`; rates are estimates, not published).

## Still open
- Trademark search for "DevGio" and an attorney's opinion before building the business name further.
- Lighthouse and real-device checks (iPhone Safari, Android Chrome) before deploying.
- Merge to `main` and deploy: waits for the owner's OK.
