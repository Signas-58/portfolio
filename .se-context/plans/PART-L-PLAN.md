# TsakaneOS Portfolio — Part L Implementation Plan: Cursor-Tracking Radial Spotlight & Noticeable Card Hover Glow

> **Status:** Completed & Verified  
> **Created:** 2026-12-27  
> **Managed by:** Roberta SE Toolkit (`v0.4.2` local base)

---

## 1. Goal & Scope
Noticeably amplify hover feedback across all portfolio cards when the user's mouse hovers over them, matching both themes while maintaining crisp readability and zero layout/stacking regressions:

### Owned by Part L
1. **Shared `.editorial-hover-card` Utility (`src/app/globals.css`):**
   - Multi-layered crimson hover glow in **Dark Editorial Mode** (`border-color: rgba(239, 68, 68, 0.8)`, outer bloom `0 0 28px rgba(239, 68, 68, 0.34)`, crisp edge ring `0 0 0 1px rgba(239, 68, 68, 0.4)`, subtle inner crimson radiance `inset 0 0 26px rgba(239, 68, 68, 0.12)`, and `translateY(-2px)` lift when motion is allowed).
   - Matching cobalt blue hover glow in **Recruiter View / Light Mode** (`border-color: rgba(37, 99, 235, 0.65)`, `0 0 24px rgba(37, 99, 235, 0.2)`, `0 10px 28px rgba(37, 99, 235, 0.12)`).
   - **Cursor-Tracking Radial Spotlight (`::before`):** Uses CSS variables `--glow-x` / `--glow-y` to cast a live mouse-following spotlight gradient across whichever card the user is hovering (`pointer-events: none` so clicks, links, buttons, and `absolute` accent bars remain untouched).
   - Scoped cleanly with `[data-build-state="built"]` specificity so settled agent-built cards glow cleanly without interfering with `pending` / `blank` animations.
2. **Zero-Re-Render Pointer Tracker (`src/context/ThemeContext.tsx`):**
   - Single passive delegated `pointermove` listener updating `--glow-x` and `--glow-y` on hovered `.editorial-hover-card` elements (works across Dark Mode, Recruiter Mode, and `Agents: OFF`).
3. **Wire `.editorial-hover-card` Across Portfolio Cards:**
   - `Hero.tsx` (identity frame + role cards), `MetricsBar.tsx` (4 metric tiles), `About.tsx` (narrative + 4 competency cards), `Experience.tsx` (Metbank + MSU cards), `Projects.tsx` (Flagship showcase, 4 Flagship metric tiles, Systems Matrix cards), `AILab.tsx` (FRIDAY terminal panel), `GithubDashboard.tsx` (profile, 3 repo cards, language distribution), `Skills.tsx` (6 skill cards + research radar), and `Contact.tsx` (channels panel, channel tiles, Inquiry card).

---

## 2. Exact Files to Modify
| Action | Path | Role |
| :--- | :--- | :--- |
| Modify | `src/app/globals.css` | Define `.editorial-hover-card` dark/light glow shadows, radial pointer spotlight `::before`, and reduced-motion/built specificity rules |
| Modify | `src/context/ThemeContext.tsx` | Delegated passive `pointermove` listener updating `--glow-x` / `--glow-y` CSS variables |
| Modify | `Hero.tsx`, `MetricsBar.tsx`, `About.tsx`, `Experience.tsx`, `Projects.tsx`, `AILab.tsx`, `GithubDashboard.tsx`, `Skills.tsx`, `Contact.tsx` | Add `editorial-hover-card` class onto card containers cleanly |

---

## 3. Guardrails (`05-infra-scale-ux.md`)
- **Zero Child Layout Mutations:** Do not alter `position` on card children (`::before` stays `pointer-events: none`) so existing `absolute` top bars (`Hero.tsx`) and buttons/inputs work identically.
- **Reduced Motion Safe:** Skip `translateY(-2px)` under `prefers-reduced-motion: reduce` while keeping the crisp border/shadow glow intact.
- **Zero New Dependencies:** Pure CSS variables + single delegated listener.

---

## 4. Verification Criteria (Local Before Push)
1. `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` exit `0`.
2. Headless Edge telemetry verifies hovering over cards updates `--glow-x` / `--glow-y` and triggers computed glowing `box-shadow` (`rgba(239, 68, 68, ...)` in dark mode and `rgba(37, 99, 235, ...)` in Recruiter Mode) with `errors: []`.
3. Refresh live preview at `http://localhost:3000` cleanly before any commit/push.
