# TsakaneOS Portfolio — Part H Implementation Plan: IntroSwarmSplash, BlueprintReveal, CloneCardGrid & SwarmCursors Integration

> **Status:** Completed & Verified  
> **Created:** 2026-12-23  
> **Managed by:** Roberta SE Toolkit (`v0.3.1` + Part G verified base)

---

## 1. Module Scope & Boundaries

### Owned by Part H
1. **`src/components/IntroSwarmSplash.tsx` (`~2.0s` Silent Monogram Launch):**
   - Renders centered rounded-square `TS` badge matching [Navbar.tsx](file:///c:/Workspace/portfolio/src/components/Navbar.tsx) dark branding (`#0A0A0A`, `border-red-500/60`, subtle crimson glow) over `#050505`.
   - **Zero loading/W.I.P. text:** Strictly no `"Assembling..."` dock pill, no progress bar, and no `Skip` button.
   - **Sequence (`~2.0s`):**
     - `0.00s–0.85s`: 12 label-free colored cursors fly in from edges to orbit tightly around the centered `TS` badge.
     - `0.85s–1.10s`: `TS` fades out while arrows morph into crisp white crosshair (`+`) drawing cursors and scatter toward Hero bounds.
     - `1.10s–2.00s`: Brief blue Figma wireframe bounding boxes (`border-sky-500/80` with corner handles and tiny monospace dimension labels) + crimson highlight sweep flash as the Hero snaps cleanly into focus; emits `tsakane-intro-done` and unmounts smoothly into idle `SwarmCursors`.
   - **Session & Replay Integration:** Stores `tsakane_intro_seen=1` in `sessionStorage` so refreshes/back links skip to Hero; re-triggers whenever `introReplayCount` increments from Part G's icon-only Replay button.
   - **Real DOM First:** Semantic Hero DOM stays mounted underneath from first paint (`pointer-events-none` splash layer only).
   - **Guardrails:** Disabled in Recruiter Mode, on mobile (`< 768px`), when `isSwarmEnabled === false`, and on passive initial loads if `prefers-reduced-motion: reduce` (manual navbar **Replay** click still plays locally on Windows for inspection).

2. **`src/components/BlueprintReveal.tsx` (`~1.1s` Misaligned-to-Snapped Wireframe Reveal):**
   - Wraps the **Flagship Deployment** headline/description (`Projects.tsx`) prominently and section headings across `About`, `Experience`, `Projects`, `AILab`, `GithubDashboard`, `Skills`, and `Contact`.
   - Runs once per scroll intersection (`IntersectionObserver` / `viewport={{ once: true }}`):
     - `0.0s–0.3s`: Spawns slightly off-grid (`rotate(-1.2deg)`, `translateX(10px)`) inside a blue Figma box (`border-sky-500/80`, 4 corner resize handles, optional monospace dimension pill, blinking I-beam caret).
     - `0.3s–0.55s`: Brief `scaleX(0.985) -> 1` snap flush to `0deg` and `translateX(0px)` against a crisp crimson left vertical margin guide.
     - `0.55s–1.1s`: Selection box tightens description `max-width` slightly for clean line wrapping and sweeps a translucent blue bottom highlight bar before fading out wireframe chrome.
   - Renders `children` completely flat/inert in Recruiter Mode, mobile (`< 768px`), or when `isSwarmEnabled === false`.

3. **`src/components/CloneCardGrid.tsx` (`~1.35s` Clone-and-Rewrite Sequence):**
   - Reusable grid/row wrapper for:
     - **Hero right floating role cards** (`Hero.tsx`, `hero-role-*`)
     - **Flagship Deployment 4-stat metrics row** (`<1.2s`, `4 Layers`, `Whisper`, `FastAPI` in `Projects.tsx`)
     - **The Systems Matrix** cards (`Projects.tsx`)
   - Keeps real semantic cards in DOM from first paint for SEO/a11y; once scrolled into view in desktop dark mode (`!isRecruiterMode && isSwarmEnabled`), sibling slots render temporary `aria-hidden="true"` visual clones mirroring Slot 0 inside crisp selection borders with slight staggered offset, then sweep left-to-right translucent blue highlight bars as real card content cross-fades cleanly in.

4. **`src/components/SwarmCursors.tsx` & `src/app/page.tsx` Integration:**
   - Mount `<IntroSwarmSplash />` cleanly in [page.tsx](file:///c:/Workspace/portfolio/src/app/page.tsx).
   - Coordinate handoff on initial launch and `introReplayCount` so `SwarmCursors` yields during `IntroSwarmSplash` and takes over smoothly afterward.
   - Keep **14 label-free colored cursor arrows** (no pill labels, matching the video and earlier preference), `Blank -> Blur -> Type-in -> Built` staged reveals on non-cloned cards, and pointer-anchored swirl.
   - Expand `[data-swarm-exclude]` detection with an `~80px` proximity margin around `getBoundingClientRect()` so orbiting cursors never clip over **Dispatch an Inquiry** inputs when pointer rests near the card border.

### Explicitly Deferred to Part I
- Full local browser telemetry & Edge checks across initial `TS` launch, Replay trigger, misaligned-to-snapped Flagship reveal, clone-and-rewrite grids, Inquiry `80px` margin, Recruiter Mode, keyboard focus, and `390x844` mobile layout before pushing to GitHub.

---

## 2. Exact Files to Create / Modify

| Action | Path | Role |
| :--- | :--- | :--- |
| Create | `src/components/IntroSwarmSplash.tsx` | Silent `TS` monogram swarm -> `+` crosshair scatter -> Figma wireframe handoff |
| Create | `src/components/BlueprintReveal.tsx` | Misaligned (`rotate(-1.2deg)`, `translateX(10px)`) -> crisp snapped wireframe + paragraph reflow |
| Create | `src/components/CloneCardGrid.tsx` | Visual clone + blue highlight-sweep rewrite for Hero role stack, Flagship metrics & Systems Matrix |
| Modify | `src/components/SwarmCursors.tsx` | Coordinate `IntroSwarmSplash` handoff/replay + `80px` `[data-swarm-exclude]` perimeter buffer |
| Modify | `src/app/page.tsx` | Mount `<IntroSwarmSplash />` |
| Modify | `src/components/Hero.tsx`, `Projects.tsx`, `About.tsx`, `Experience.tsx`, `AILab.tsx`, `GithubDashboard.tsx`, `Skills.tsx`, `Contact.tsx` | Apply `BlueprintReveal` on headers/Flagship showcase and `CloneCardGrid` on role cards, metrics row & Systems Matrix |

---

## 3. Production & Accessibility Guardrails (`05-infra-scale-ux.md`)
- **`[T1]` Non-Blocking Overlays & SEO:** All splash/wireframe/clone overlays use `pointer-events-none` and `aria-hidden="true"`, while real copy remains readable in SSR DOM from initial paint.
- **`[T1]` Recruiter & Motion Safety:** Disabled in Recruiter Mode, `< 768px` mobile, and `Agents: OFF`; passive splash respects `prefers-reduced-motion: reduce`.
- **`[T1]` Zero New Dependencies:** Uses existing `framer-motion`, React, `IntersectionObserver`, and `requestAnimationFrame`.

---

## 4. Verification Criteria for Part H
1. `npx.cmd tsc --noEmit`, `npm.cmd run lint`, and `npm.cmd test` exit `0`.
2. Local browser inspection confirms `TS` launch splash plays cleanly once per session (~2.0s) with zero `"Assembling..."` / `Skip` chrome, and replays cleanly when clicking the navbar `Replay` button.
3. Flagship showcase exhibits misaligned-to-snapped wireframe + column reflow, Metrics / Systems Matrix execute visual clone-and-rewrite, and cursor orbits stay `>= 80px` clear of **Dispatch an Inquiry** inputs.
