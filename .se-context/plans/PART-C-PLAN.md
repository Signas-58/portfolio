# TsakaneOS Portfolio — Part C Implementation Plan: API Contact Hardening, Security Headers & Final Verification

> **Status:** Completed & Verified (`tsc --noEmit` 0 errors, `eslint` 0 errors, live headers & `/api/contact` probes passed; `next build` compiled & flagged `next@16.4.2` upgrade advisory)  
> **Created:** 2026-12-18  
> **Managed by:** Roberta SE Toolkit

## 1. Module Scope & Boundaries
### Owned by Part C
- **Harden `/api/contact` (`src/app/api/contact/route.ts` & honeypot field in `src/components/Contact.tsx`):**
  - Keep `process.env.BREVO_API_KEY` & `process.env.BREVO_SENDER_EMAIL` handling intact.
  - Strict typed request parsing & field bounds (safe JSON parse returning `400` on malformed JSON, name `2..120`, valid email format `<=254`, category `<=100`, message `5..4000`, silent rejection or `400` if hidden honeypot field is filled by bots).
  - Basic IP-based sliding-window rate limiting (`5` requests per `60s` returning `429 Too Many Requests` + `Retry-After` header). *(Note: per-instance memory window protects warm runtimes without external DB/Redis overhead.)*
  - Explicit `8000ms` outbound timeout using `AbortSignal.timeout(8000)` / `AbortController` on the Brevo `fetch` call, returning clean `504` on timeout or accurate HTTP status codes (`400`, `429`, `500`, `502`) without leaking stack traces.
- **Browser Security Headers (`next.config.ts`):**
  - Configure `headers()` for all routes (`/:path*`):
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: DENY`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
    - Balanced `Content-Security-Policy` allowing Next.js inline/hydrated scripts, Google Fonts (if loaded), GitHub API (`https://api.github.com`), GitHub avatars (`https://avatars.githubusercontent.com`), and self-hosted PDF/images cleanly.
- **Unused Import & Warning Cleanup:**
  - Tidy pre-existing unused icon imports in `Contact.tsx`, `CVModal.tsx`, `Skills.tsx`, and `GithubDashboard.tsx` so `eslint` reports zero warnings on modified/touched components.
- **Verification & Living Docs Sync:**
  - Run `npx tsc --noEmit`, `npm run lint`, and live runtime verification via dev server (`localhost:3000`) checking security headers, `/api/contact` validation/429 behavior, desktop (`1280x800`) + mobile (`390x844`) layout, Dark Editorial + `SwarmCursors` + Recruiter Mode toggle.
  - Update `.se-context/PROGRESS.md` & `DECISIONS.md` and run Roberta audit.

## 2. Pre-Flight Security & Dependency Gate
- **New Dependencies:** None — strict TypeScript validation + Web `AbortController` + Next.js built-in `headers()`.
- **Secret Handling:** `BREVO_API_KEY` remains exclusively server-side in `process.env`; zero secrets exposed or modified.

## 3. Exact Files to Create / Modify
| Action | Path | Purpose / Interface |
| :--- | :--- | :--- |
| Modify | `src/app/api/contact/route.ts` | Input validation, honeypot check, rate limit (`429`), `AbortController` 8s timeout, clean HTTP error envelopes |
| Modify | `src/components/Contact.tsx` | Hidden non-intrusive honeypot field + clean unused `MessageSquare` import |
| Modify | `next.config.ts` | Add `headers()` security policy (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `CSP`) |
| Modify | `src/components/CVModal.tsx`, `Skills.tsx`, `GithubDashboard.tsx` | Clean unused icon/var eslint warnings |

## 4. Verification Criteria
- [ ] `npx tsc --noEmit` passes with 0 errors.
- [ ] `npm run lint` passes with 0 errors.
- [ ] `POST /api/contact` rejects invalid payloads (`400`) and triggers `429` after rapid burst requests without crashing.
- [ ] Response headers on `/` contain `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Content-Security-Policy`.
- [ ] Responsive rendering verified at desktop & `390x844` mobile in both Dark Editorial and Recruiter View / Light Mode.
