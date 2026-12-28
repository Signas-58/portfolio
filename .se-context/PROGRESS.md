# TsakaneOS Portfolio — Progress & Technical Debt (`PROGRESS.md`)

> **Last Updated:** 2026-12-28
> **Managed by:** Roberta SE Toolkit

## Completed
- [x] (2026-12-28) Security Upgrade: Merged `security/next-upgrade` (`next@16.4.2 -> 16.5.3`, `eslint-config-next@16.5.3`, `experimental.agentUpgrade: "security"`), resolving `TD-001`.
- [x] (2026-12-28) Released v0.4.3: Part L: Noticeable multi-layered card hover glow and cursor-tracking radial spotlight across Dark Editorial and Recruiter Light modes
- [x] (2026-12-28) Part L: Added shared .editorial-hover-card glow utility & delegated pointermove spotlight (--glow-x/--glow-y) across all 47 portfolio cards in Dark Editorial and Recruiter modes (verified crimson/blue glow telemetry, tsc, eslint, 6/6 smoke tests, next build).
- [x] (2026-12-27) Released v0.4.2: Part K: High-speed character-by-character typing and live Range-tracked caret across cards, BlueprintReveal, and rewritten CloneCardGrid cards
- [x] (2026-12-27) Part K: Built super-speed DOM TreeWalker character-by-character typing engine & live Range-tracked typing caret in SwarmCursors.tsx; aligned globals.css, BlueprintReveal, and CloneCardGrid (verified blank=0 -> 23..885 char ramp, caret tracking, tsc, eslint, 6/6 smoke tests, next build).
- [x] (2026-12-25) Released v0.4.1: Part J: 5s IntroSwarmSplash, slower deliberate cursor build pacing, strict cursor ownership over CloneCardGrid/BlueprintReveal, and live Figma wireframe flash
- [x] (2026-12-25) Part J: Extended IntroSwarmSplash to 5s, slowed cursor kinetics & build staging, enforced single SwarmCursors viewport queue over BlueprintReveal/CloneCardGrid, and added live Figma wireframe flash overlays.
- [x] (2026-12-24) Released v0.4.0: Part G-I: silent TS IntroSwarmSplash, misaligned-to-snapped BlueprintReveal, CloneCardGrid highlight rewrites, navbar Replay control, and 80px Inquiry exclusion buffer
- [x] (2026-12-24) **Part I:** Completed cross-mode Edge verification (`390x844` mobile overflow `0`, Recruiter Mode overlay isolation, `prefers-reduced-motion: reduce`, keyboard navigation & focus, `/api/health`, `/api/contact` validation, 5 security headers, expanded `tests/smoke.test.mjs` `6/6`, live preview on `http://localhost:3000`).
- [x] (2026-12-24) **Part H:** Built `IntroSwarmSplash.tsx` (silent `~2.0s` `TS` launch, crosshair scatter, zero Skip/loading chrome), `BlueprintReveal.tsx` (misaligned-to-snapped Flagship & header wireframe reveals), and `CloneCardGrid.tsx` (Hero role stack, Flagship metrics & Systems Matrix clone-and-rewrite sweeps); added `80px` Inquiry buffer to `SwarmCursors.tsx` (`tsc`, `eslint`, `npm test`, `next build`, and Edge CDP verified cleanly).
- [x] (2026-12-24) Released v0.3.2: Part G: Roberta v0.7.0 readable Blueprint Duotone system screenshots in README Abstract, Flagship Architecture + AI Lab storyboard flows, fixed CV modal highlight, and v0.3.2 Blueprint PDF manual.
- [x] (2026-12-24) **Part G:** Audited existing codebase, polished `TSAKANE.OS` status dot with `motion-reduce:hidden` fallback, added icon-only Replay trigger (`RotateCcw`) & `introReplayCount`/`triggerIntroReplay` in `ThemeContext`, and normalized all 20 external `target="_blank"` links to `rel="noopener noreferrer"`.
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
- None (all Part G–L features and Next.js `16.5.3` security upgrade verified and ready on `main`).

## Pending
- None (`TD-002` and `TD-003` documented in `TECH_DEBT.md` for optional future polish).

## Technical Debt & Follow-Ups
- See `.se-context/TECH_DEBT.md` (`TD-001` Next.js security advisory upgrade, `TD-002` stateless rate limiter note, `TD-003` GitHub avatar `<img>` warning).
