# TsakaneOS Portfolio — Part J Implementation Plan: Swarm-Driven Choreography, 5s Splash, Slow Build Pacing & Figma Wireframe Flash

> **Status:** Completed & Verified  
> **Created:** 2026-12-24  
> **Managed by:** Roberta SE Toolkit (Refinement on local `v0.4.0` preview)

---

## 1. User Inspection Findings Addressed

Based on local visual testing at `http://localhost:3000`:
1. **`IntroSwarmSplash` too brief (`2s` -> `5s`):** Extend total launch sequence to **`5.0s`** (`0–1.85s` orbit around `TS`, `1.85–2.85s` morph into `+` crosshairs & scatter, `2.85–5.00s` Figma wireframe reveal & Hero handoff), keeping Hero items waiting cleanly until the splash hands off.
2. **Cursor motion & build speed too fast:** Decelerate cursor flight/sweep easing (`ease ~0.06`, perimeter `0.52`, typing `0.36`) and extend staged builds (`blank` -> `blur` -> `typing` -> `built` across ~`2.4s–3.2s`) so viewers clearly follow cursors traveling to each element and typing content into place.
3. **Cursors must strictly own EVERY card (including `CloneCardGrid` & `BlueprintReveal`):** Replace independent `IntersectionObserver` timers in `BlueprintReveal.tsx` and `CloneCardGrid.tsx` with a single **Swarm-Driven Choreography Queue** in `SwarmCursors.tsx` (`MAX_CONCURRENT_BUILDS = 2`, strict top-to-bottom viewport queue). No card, header reveal, or clone sequence renders, duplicates, or transitions until active SwarmCursors physically arrive on that `[data-agent-target]`!
4. **Blue Figma wireframe flash on EVERY cursor build:** Render dynamic sky-blue Figma wireframe bounding boxes (flashing border, 4 corner square resize handles, and live measured `W × H` monospace dimension badge) synced to `getBoundingClientRect()` inside `SwarmCursors.tsx` for every card entering `activeBuilding` (`blank` / `blur` stages).

---

## 2. Exact Files to Modify & Key Interfaces

| Action | Path | Change |
| :--- | :--- | :--- |
| Modify | `src/components/IntroSwarmSplash.tsx` | Extend splash timeline to `5000ms` (`1850ms` orbit, `2850ms` crosshair scatter + emit `tsakane-intro-wireframes`, `5000ms` exit + emit `tsakane-intro-done`) |
| Modify | `src/components/SwarmCursors.tsx` | Add bounded viewport work queue (`MAX_CONCURRENT_BUILDS = 2`), slower kinetics/build timings, and live `#swarm-wireframes` Figma box pool (`border-sky-400`, corner handles, live `W × H` badge) for every active building target |
| Modify | `src/components/BlueprintReveal.tsx` | Remove independent `IntersectionObserver` timer; expose `data-agent-target` (`data-agent-mode="blueprint"`) and synchronize `'boxed' -> 'snapping' -> 'reflow' -> 'settled'` strictly from `data-build-state` set by `SwarmCursors` |
| Modify | `src/components/CloneCardGrid.tsx` | Remove independent `IntersectionObserver` timer; expose `data-agent-target` (`data-agent-mode="clone"`) and synchronize `'pending' -> 'cloning' -> 'rewriting' -> 'done'` strictly from `data-build-state` (`blank -> blur -> typing -> built`) driven by `SwarmCursors` |
| Modify | `src/app/globals.css` | Style `data-agent-mode="clone"` / `"blueprint"` pending visibility cleanly without clipping inner overlays, and preserve `data-build-state` -> `[data-clone-slot]` coordination |

---

## 3. Guardrails (`05-infra-scale-ux.md`)
- **Zero Recruiter / Mobile / Off-Toggle Friction:** In `Recruiter View / Light Mode`, `< 768px` mobile, or `Agents: OFF`, all `[data-agent-target]` elements including `BlueprintReveal` and `CloneCardGrid` render immediately settled (`built` / `done`) with zero delay.
- **Zero Stale Invisible Cards:** When scrolling quickly, queued items wait briefly in FIFO viewport order with cursors physically visiting every visible target cleanly; unmount/toggle cleanup forces any remaining targets to `built`.
- **Inquiry Form Protection Preserved:** `80px` perimeter exclusion around `[data-swarm-exclude]` (`Dispatch an Inquiry`) remains active.

---

## 4. Verification Criteria (Local Before Push)
1. `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` exit `0`.
2. Headless Edge telemetry confirms:
   - `IntroSwarmSplash` runs `~5.0s` cleanly (active at `1.2s`, `3.5s`, finished after `5.3s`).
   - Clone Grids & Blueprint headers stay `pending` until `SwarmCursors` actively add them to `activeBuilding` (zero premature cloning/rendering without cursors present).
   - Live Figma wireframe overlay (`data-wireframe-box`) renders sky-blue handles + `W × H` pill whenever cursors work on a target card.
3. Restart local preview at `http://localhost:3000` so Tsakane can re-verify visually before committing/pushing to GitHub.
