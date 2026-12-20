# TsakaneOS Portfolio — Part D Implementation Plan: Observability, Timeout Resilience & Smoke Tests

> **Status:** Completed & Verified  
> **Created:** 2026-12-20  
> **Managed by:** Roberta SE Toolkit

## 1. Module Scope & Boundaries
### Roadmap for This Pass
- **Part D (This Plan):** Observability (`/api/health`), GitHub fetch timeout resilience (`GithubDashboard.tsx`), and automated smoke tests (`tests/smoke.test.mjs`) to bring `portfolio` to **100/100 even under Tier 2 auditing**.
- **Part E:** Full `v0.3.0` Blueprint User Manual pipeline — AST architecture map (`diagram --mode ast`), live route desktop + mobile captures (`capture --sketch`), standalone `docs/USER_MANUAL.md` / `.html` / `.pdf` export (`export-manual --pdf`), `.se-context/` sync, and SemVer release.

### Owned by Part D
1. **`src/app/api/health/route.ts`:**
   - Lightweight `GET /api/health` liveness route returning HTTP `200` with `{ ok: true, service: "tsakane-portfolio", timestamp: new Date().toISOString() }` and `Cache-Control: no-store` (resolves `OBS-NO-HEALTH` under Tier 2).
2. **`src/components/GithubDashboard.tsx`:**
   - Keep existing unmount `AbortController` cleanup AND add an explicit `8000ms` request timeout (`setTimeout(() => controller.abort(), 8000)` cleared in `finally`) so a stalled GitHub API call never hangs client fetching indefinitely.
3. **`tests/smoke.test.mjs` & `package.json`:**
   - Add a zero-dependency Node built-in test suite (`node --test tests/smoke.test.mjs`) verifying:
     - `next.config.ts` exports required security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`).
     - `src/app/api/health/route.ts` returns `200` with `ok: true` and UTC ISO timestamp.
     - `src/app/api/contact/route.ts` validates inputs (`400`), honors honeypot silently (`200`), enforces sliding-window rate limits (`429` + `Retry-After`), and escapes HTML.
     - `GithubDashboard.tsx` enforces an explicit timeout on its `api.github.com` `fetch()`.
   - Add `"test": "node --test tests/smoke.test.mjs"` to `package.json` (resolves `OBS-NO-TESTS`).

### Explicitly Deferred to Part E
- Generating `docs/diagrams/architecture.{svg,excalidraw}`, live route screenshots/sketches, `docs/USER_MANUAL.{md,html,pdf}`, `.se-context/ARCHITECTURE.md` / `PROGRESS.md` sync, and SemVer bump.

## 2. Exact Files to Create / Modify
| Action | Path | Purpose / Interface |
| :--- | :--- | :--- |
| Create | `src/app/api/health/route.ts` | `GET /api/health` JSON liveness endpoint (`Cache-Control: no-store`) |
| Modify | `src/components/GithubDashboard.tsx` | Add `8000ms` timeout (`setTimeout` + `finally` cleanup) on `AbortController` |
| Create | `tests/smoke.test.mjs` | Zero-dep `node:test` smoke suite covering headers, `/api/health`, `/api/contact`, and timeout guard |
| Modify | `package.json` | Add `"test": "node --test tests/smoke.test.mjs"` |

## 3. Production & Security Guardrails (`Tier 1` + `Tier 2` API Resilience)
- **Zero Hardcoded Secrets (`01-security-hardening.md`):** `/api/health` exposes no environment variables, secrets, or internal filesystem paths.
- **Network Timeouts (`02-resilience-api.md`):** Explicit `8s` timeout on `GithubDashboard.tsx` outbound fetch with `finally { clearTimeout(...) }` leak prevention.
- **New Dependencies:** Zero (uses Node 22 built-in `node:test` and `node:assert/strict`).

## 4. Verification Criteria
- [ ] `npm run test` (`node --test tests/smoke.test.mjs`) passes 100%.
- [ ] `npx tsc --noEmit` and `npm run lint` pass with 0 errors.
- [ ] `roberta_cli.py audit --path C:\Workspace\portfolio --prod --tier 2` scores **100/100** (`0` findings).
