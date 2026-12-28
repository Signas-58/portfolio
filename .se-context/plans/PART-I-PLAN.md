# TsakaneOS Portfolio — Part I Implementation Plan: Final Cross-Mode Local Verification, Audit & Release Sync

> **Status:** Completed & Verified  
> **Created:** 2026-12-24  
> **Managed by:** Roberta SE Toolkit (Part G + Part H verified cleanly)

---

## 1. Module Scope & Boundaries

### Owned by Part I
1. **Cross-Mode Local Verification (`http://localhost:3000`, Headless Edge CDP):**
   - **Mobile Responsiveness (`390×844`):** Verify zero horizontal overflow, clean mobile menu drawer, crisp typography, and confirm `IntroSwarmSplash`, `SwarmCursors`, `BlueprintReveal`, and `CloneCardGrid` stay disabled on mobile (`< 768px`).
   - **Recruiter View / Light Mode:** Verify clean slate/cobalt palette (`#f0f4f9` / `#2563EB`), zero cursor overlays, zero wireframe boxes, Replay button hidden, and legible contrast.
   - **Accessibility & Keyboard Focus:** Verify `Tab` / `Enter` navigation and visible focus rings on Replay button, `Agents: ON / OFF` toggle, Recruiter View toggle, Flagship Layer `L0`–`L3` tabs (`ArrowLeft`/`ArrowRight`), and Systems Matrix filter pills; confirm `prefers-reduced-motion: reduce` keeps passive `TSAKANE.OS` indicator static and bypasses initial passive splash.
   - **API & Header Sanity Check:** Verify `/api/health`, `/api/contact` validation/honeypot/rate-limit behavior, and `next.config.ts` security headers remain green (`npm test`, `npm run build`).
2. **Roberta Documentation & Pre-Push Release Hygiene:**
   - Decide SemVer release bump (`v0.3.2` vs `v0.4.0`) + run `roberta_cli.py release` + `roberta_cli.py audit --path . --prod`.
   - Sync `tests/smoke.test.mjs` if any new unit assertions for Part G/H files (`IntroSwarmSplash`, `Replay`, `rel="noopener noreferrer"`) are desired.
3. **Hard Gate Before `git push`:**
   - Confirm user's own local visual check passes on `http://localhost:3000` (and handle optional Next.js `next@16.4.2` security patch only if approved) **before** committing/pushing to `origin/main`.

### Explicitly Deferred / User-Controlled
- Pushing to GitHub (`origin/main`) and triggering Vercel deployment (`tsakane.co.zw`) happens only after user sign-off on local preview.

---

## 2. Files Possibly Touched in Part I

| Action | Path | Purpose |
| :--- | :--- | :--- |
| Optional Modify | `tests/smoke.test.mjs` | Add static regression checks for Part G/H guards (`rel="noopener noreferrer"`, splash/overlay attributes) |
| Modify (on sign-off) | `README.md`, `package.json`, `.se-context/PROGRESS.md`, `TECH_DEBT.md` | Release bump & living documentation sync prior to push |

---

## 3. Verification Criteria for Part I
- [ ] `390×844` mobile Edge viewport shows `scrollWidth <= innerWidth` with zero clipped controls or active cursor overlays.
- [ ] Dark Editorial desktop, Recruiter View / Light Mode, `prefers-reduced-motion: reduce`, and keyboard focus tests pass with `0` console/runtime errors.
- [ ] `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`, and `roberta_cli.py audit --path . --prod` pass cleanly.
- [ ] User confirms local preview at `http://localhost:3000` looks right before pushing to GitHub.
