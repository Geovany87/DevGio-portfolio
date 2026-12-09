> Internal project: provider and client are the same person. Sample prepared to document the process.

# Handoff and Acceptance: Portfolio website redesign v5 (DevGio)

Developer: DevGio (Geovany Cardoza) · Client: Geovany Cardoza (internal) · Handoff date: [at delivery] · SOW-2026-0001-INT

## Delivered
- Source code: github.com/Geovany87/geovany-portfolio, branch **`redesign-v5`** (not merged to `main`, not deployed)
- Brand files: `public/brand/` (logo, icon, favicon set), `docs/brand/logo-blueprint.md`, `docs/brand/licensing-check.md`
- Plan: `docs/redesign-v5/plan.md`
- Document package: `docs/client-package/` (this folder)
- Hash manifest: `hash-manifest.txt`, generated at delivery · Manifest SHA-256: `[at delivery]`

## Accounts (owned by the owner, in the owner's name)
| Service | Account | Status |
|---|---|---|
| GitHub repository | Geovany87 | Owner's account |
| Hosting (for example Vercel) | Owner | Not part of this project (no deploy) |
| Domain registrar | Owner | Not part of this project (no purchase) |

No passwords, keys or tokens are written in this document or in the repository. MFA on: [ ] GitHub [ ] hosting [ ] registrar.

## How to run
Needs Node.js 20 or newer (CI uses Node 22).

```bash
git clone https://github.com/Geovany87/geovany-portfolio.git
cd geovany-portfolio
git checkout redesign-v5
npm ci            # install exact versions from package-lock.json
npm run dev       # local site with live reload (Vite prints the address)
npm run check     # lint + tests + full build; run before every push
npm run build     # static site in dist/ (prerendered EN and ES pages)
npm run preview   # serve the built site locally
```

## How to edit content
- All words live in **`src/content/en.js`** (English) and **`src/content/es.js`** (Spanish). Change the text in both files.
- The two files must keep **the same keys, the same list lengths and no empty strings**. `src/content/content.test.js` fails if they drift, so run `npm run check` after editing.
- Facts that are the same in both languages (email, links, photo, resume PDF, project stacks and media) live in `src/utils/data.js`.
- The resume download is `public/Geovany-Cardoza-Resume.pdf`; replace the file to update it.

## How to add a project
1. **Images:** add two WebP files to `public/images/`, `<name>-720.webp` and `<name>-1280.webp`. Videos (optional) go in `public/videos/` with a poster image.
2. **Facts:** add an entry to the `projects` array in `src/utils/data.js` with `slug`, `stack`, `live`, `repo`, `image: "/images/<name>"` and, if any, `media` (each with a `key`, `src`, `poster`, `shape`). Add `forClient: true` for paid client work (featured on the home page) or `openSource: true` for open-source work.
3. **Words:** add `projects.<slug>` to **both** `src/content/en.js` and `src/content/es.js`, using the same keys as the existing projects (`title`, `client`, `status`, `summary`, `goal`, `built`, `imageAlt`, `media.<key>.label` and `.note`, and so on).
4. **Pages:** nothing to add. The case-study route `/portfolio/<slug>` and `/es/portfolio/<slug>` and their prerendered HTML come from the `projects` array (`src/routes.jsx`).
5. Run `npm run check`, then look at the new page in both languages at 390 px and 1440 px.
6. If the project is a client's site, confirm that client's services agreement allows portfolio use and that screenshots show no personal data or admin screens.

## Verification at handoff
[ ] `npm run check` passes · [ ] CI green on the pull request · [ ] desktop 1440 px and phone 390 px checked, EN and ES · [ ] reduced-motion and no-WebGL fallback checked · [ ] contact form opens the email app · [ ] accessibility review findings fixed or listed · [ ] hash manifest generated and its hash copied into `07-certificate-of-authorship.md`

## Not done (needs the owner's approval)
Merging `redesign-v5` into `main`, deploying to production, buying a domain, paying hosting fees.

## Acceptance
The owner has reviewed the deliverables and accepts them as meeting SOW-2026-0001-INT.

Client: ____________________ (to be signed) Geovany Cardoza Date: ________
Developer: ____________________ (to be signed) Geovany Cardoza, DevGio Date: ________
