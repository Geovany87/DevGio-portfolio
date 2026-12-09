# redesign-v4 blueprint

Goal: premium, minimalist ink-and-paper redesign with cinematic 3D hero, full services catalog, EN and ES parity.
Tasks live in `prd.json` (T1 to T10, dependency-ordered; set `status` to `done` only after its verify steps pass).

Order: T1 foundation, then T2/T3/T4/T6 (parallel-safe, different files), T5, then gates T7 (a11y), T8 (perf), T9 (bilingual), T10 (release).
Rules: work only on branch `redesign-v4`; one commit per task, pushed right after; run `npm run check` before each push.
Assumptions: component file names marked "assumed" in `prd.json` must be confirmed with `ls src/components src/pages`; performance targets are proposals.

## Rollback
- `redesign-v3` and `main` are never modified by v4; production stays on main until the owner approves a merge.
- Bad task: `git revert <sha>` on redesign-v4 and push.
- Abandon v4: delete the Vercel preview and the branch (`git push origin --delete redesign-v4`); v3 remains the fallback.
- After any future merge to main: use Vercel "Promote" on the previous deployment to roll back instantly.
