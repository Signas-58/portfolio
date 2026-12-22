# TsakaneOS Portfolio — Progress & Technical Debt (`PROGRESS.md`)

> **Last Updated:** 2026-12-22
> **Managed by:** Roberta SE Toolkit

## Completed
- [x] (2026-12-22) Released v0.3.1: Part F: interactive Playwright storyboard (.se-context/manual-storyboard.json with mocked /api/contact), Rough.js CAD Title Block PDF manual, and cross-agent sync-rules (.windsurfrules, CODEX.md).
- [x] (2026-12-20) Released v0.3.0: Part D-E: added /api/health liveness endpoint, 8s timeout on GithubDashboard fetch, Node smoke tests, AST architecture diagram, live desktop/mobile Blueprint sketches, and standalone HTML/PDF User Manual.
- [x] (2026-12-20) Part D complete: added GET /api/health, explicit 8s timeout + cleanup in GithubDashboard.tsx, and tests/smoke.test.mjs (4/4 passing; Tier 2 audit 100/100 PASS).
- [x] (2026-12-19) Released v0.2.2: Update Contact inquiry placeholder name from Jane Doe to Tatenda Moyo
- [x] (2026-12-19) Released v0.2.1: Refine SwarmCursors staged Blank->Blur->Type reveal, Inquiry exclusion, Agents toggle, and mouse-anchored orbital swirl
- [x] (2026-12-19) Released v0.2.0: Dark editorial systems-architect redesign, Flagship Layer 0-3 showcase, Systems Matrix, SwarmCursors, and hardened Brevo contact API & security headers
- [x] (2026-12-18) Initialized `.se-context/` living documentation via Roberta.
- [x] (2026-12-18) **Part A:** Upgraded Dark Editorial Systems-Architect theme (`#050505` / `#0A0A0A` / `#EF4444`), new `PORTFOLIO` + `Hello, I'm Tsakane.` Hero with photo-ready System Identity card, interactive Flagship Deployment Layer 0–3 showcase, Systems Matrix filter grid, and full-site theme harmonization (`tsc --noEmit` + `eslint` 0 errors).
- [x] (2026-12-18) **Part B:** Created `SwarmCursors.tsx` (intro convergence, `[data-agent-target]` corner docking, idle mouse orbital swirl with `atan2` rotation, scroll scatter, Recruiter Mode / CV modal / mobile / `prefers-reduced-motion` auto-disable), switched `ParticleBackground.tsx` dark particles to crimson + reduced-motion static support, mounted in `page.tsx` (`tsc --noEmit` + `eslint` 0 errors).
- [x] (2026-12-18) **Part C:** Hardened `/api/contact` (JSON guard, honeypot trap, IP sliding-window `429` rate limit, strict field validation, `8s` `AbortController` timeout), added security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `CSP`) in `next.config.ts`, cleaned unused icon imports (`tsc --noEmit` 0 errors, `eslint` 0 errors, live HTTP probe verified `200`/`400`/`429` & security headers).

## In Progress
- [ ] Pushing `v0.2.1` to `origin/main` for Vercel deployment to `tsakane.co.zw`.

## Pending
- [ ] Optional Next.js patch upgrade (`next@16.4.2`, tracked in `TECH_DEBT.md` `TD-001`) if requested.

## Technical Debt & Follow-Ups
- See `.se-context/TECH_DEBT.md` (`TD-001` Next.js security advisory upgrade, `TD-002` stateless rate limiter note, `TD-003` GitHub avatar `<img>` warning).
