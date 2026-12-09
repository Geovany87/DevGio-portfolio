# Client document package: Portfolio website redesign v5 (DevGio)

> **Internal project: provider and client are the same person (Geovany Cardoza, doing business as DevGio, Philadelphia, PA). No payment is due or was made. Sample prepared to document the process.**
> Legal documents in this folder are **not legal advice; review with a licensed attorney in PR/US.**

Prepared 2026-12-09 by the Documentation Engineer under the `client-documents-standard` skill, from the templates in `04_Documents\Client Document Templates (EN-ES)\`. Governing law: Pennsylvania. Repo: github.com/Geovany87/geovany-portfolio, branch `redesign-v5`.

## Index

| File | Document | Number | Template | Status |
|---|---|---|---|---|
| `01-estimate.md` / `01-estimate.es.md` | Estimate (EN / ES) | EST-2026-0001-INT | 01_estimate | Written; acceptance unsigned |
| `02-services-agreement.md` | Services agreement (short, Pennsylvania) | dated 2026-12-09 | 05_services-agreement | Written; unsigned |
| `03-sow.md` | Scope of work with acceptance criteria | SOW-2026-0001-INT | 04_scope-of-work | Written; unsigned |
| `04-invoice.md` | Invoice, balance due $0.00 | INV-2026-0001-INT | 02_invoice | Written; not sent |
| `05-receipt.md` | Receipt, $0.00 received | RCT-2026-0001-INT | 03_receipt | Written; unsigned |
| `06-ip-assignment.md` | Self-assignment note and third-party licenses | — | 06_ip-assignment | Written; unsigned |
| `07-certificate-of-authorship.md` | Certificate of authorship and ownership | CERT-2026-0001-INT | 08_certificate-of-authorship | Written; **manifest hash pending** |
| `08-handoff-and-acceptance.md` / `.es.md` | Handoff and acceptance (EN / ES) | — | 09_handoff-and-acceptance | Written; acceptance unsigned |

No privacy policy or terms of service: the site collects no data (the contact form is a mailto link and there is no analytics). Add them if analytics, a server form or cookies are added later.

## Delivery gate status (2026-12-09)

| Gate item (standard #) | Exists | Done |
|---|---|---|
| Services agreement (#2) | Yes | No: to be signed |
| Final receipt (#5) | Yes ($0.00) | No: to be signed |
| IP assignment or license (#8) | Yes (self-assignment note) | No: to be signed |
| Certificate with hash manifest (#9) | Yes | **No: manifest not generated; hash placeholder** |
| Handoff and acceptance (#10) | Yes | No: to be signed; verification boxes unchecked |

**Result: not delivered.** Every required document exists, but the package is open until the owner (1) generates the hash manifest and copies its SHA-256 into `07-certificate-of-authorship.md`, (2) signs the documents, and (3) checks the handoff boxes. Merging and deploying are separate and need the owner's approval.

## Generate the manifest at delivery
Hash a frozen copy (for example a `git archive` zip of the final commit, or the `dist/` build), not the working folder:

```powershell
& "C:\Users\yovap\OneDrive\Desktop\04_Documents\Client Document Templates (EN-ES)\tools\New-HashManifest.ps1" -Path "<folder with the final files>" -OutFile "<this folder>\hash-manifest.csv"
```

It prints the manifest SHA-256 to paste into the certificate. The certificate names `hash-manifest.txt`; if you keep the script's `.csv`, change that one line so it matches the real file.

## Document register rows to add
I did not edit `00_document-register.csv` (outside the allowed folder). Rows to add:

```csv
EST-2026-0001-INT,estimate,Geovany Cardoza (internal),Portfolio website redesign v5 (DevGio),2026-12-09,0.00,internal sample,docs/client-package/01-estimate.md
SOW-2026-0001-INT,sow,Geovany Cardoza (internal),Portfolio website redesign v5 (DevGio),2026-12-09,0.00,internal sample,docs/client-package/03-sow.md
INV-2026-0001-INT,invoice,Geovany Cardoza (internal),Portfolio website redesign v5 (DevGio),2026-12-09,0.00,internal sample - nothing due,docs/client-package/04-invoice.md
RCT-2026-0001-INT,receipt,Geovany Cardoza (internal),Portfolio website redesign v5 (DevGio),2026-12-09,0.00,internal sample - nothing received,docs/client-package/05-receipt.md
CERT-2026-0001-INT,certificate,Geovany Cardoza (internal),Portfolio website redesign v5 (DevGio),2026-12-09,0.00,manifest pending,docs/client-package/07-certificate-of-authorship.md
```

## Open items
- Rates in the estimate are DevGio tier midpoints tagged EST (PR $65/h, mainland $110/h), not published rates. Replace them with real rates before quoting a client.
- "DevGio" name not cleared (USPTO, PA and PR searches, attorney opinion): see `docs/brand/licensing-check.md`.
- `docs/brand/licensing-check.md` says the licenses are listed in `THIRD-PARTY-LICENSES.md`, but that file does not exist in the repo yet. Schedule B of `06-ip-assignment.md` lists them in the meantime.
- Bricolage Grotesque is in `package.json` and `src/index.css` but not installed or imported. Decide whether it ships and update Schedule B.
- The standard keeps delivery packages outside the code repo. This sample is in the repo at the owner's request; it contains no secrets, but it becomes public if the repo is public.
- Have `legal-ip-specialist` review the shortened agreement wording before reusing it for a paying client.
