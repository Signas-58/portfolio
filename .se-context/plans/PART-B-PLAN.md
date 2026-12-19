# TsakaneOS Portfolio — Part B Implementation Plan: Multi-Agent SwarmCursors & Ambient Particle Polish

> **Status:** Completed & Verified (`tsc --noEmit` + `eslint` 0 errors)  
> **Created:** 2026-12-18  
> **Managed by:** Roberta SE Toolkit

## 1. Module Scope & Boundaries
### Owned by Part B
- **Multi-Agent Swarm Cursors (`src/components/SwarmCursors.tsx`):**
  - 6 named cursor agents (`FRIDAY`, `DZIDZA`, `SEC_OPS`, `DATA_SQL`, `API_NET`, `UI_SYS`) with distinct crisp badge colors.
  - **3-Phase Physics State Machine (`requestAnimationFrame`):**
    1. **Intro Convergence (`0–1.1s`):** Cursors start clustered/swirling briefly near the Hero centerpiece, then burst outward to inspect visible `data-agent-target` elements.
    2. **Element-Anchored Inspection (`scroll` / active browsing):** Instead of wandering blindly over paragraph text, each cursor resolves its target via visible `[data-agent-target]` elements' corners/edges (`getBoundingClientRect()`), drawing a subtle Figma-style corner selection ring/label when docked on a card.
    3. **Idle Orbital Swirl (`~1000ms` of mouse stillness):** When the user stops moving their mouse, cursors smoothly converge and orbit in tilted/staggered circular paths around `(mouseX, mouseY)` using trigonometric orbital motion, rotating each arrow along its tangent velocity vector (`atan2`).
    4. **Resume on Scroll:** Any `scroll` event immediately breaks orbit mode and re-targets visible cards in the newly scrolled section.
  - **Guardrails & Non-Interference:**
    - Container is strictly `pointer-events-none fixed inset-0 z-40 hidden md:block` (never blocks buttons, links, inputs, or modals; hidden on mobile).
    - Automatically disabled when `isRecruiterMode === true` (Recruiter View / Light Mode stays crisp and distraction-free) OR when `isCVModalOpen === true` OR when `prefers-reduced-motion: reduce` is active.
- **Mount in `src/app/page.tsx`:** Render `<SwarmCursors />` cleanly inside `<main>`.
- **Ambient Particle Sync (`src/components/ParticleBackground.tsx`):**
  - Update Dark Editorial particle color from legacy cyan (`rgba(0, 243, 255, ...)`) to subtle crimson (`rgba(239, 68, 68, 0.35)` / connecting lines `rgba(239, 68, 68, 0.09)`), keeping blue (`rgba(37, 99, 235, ...)`) in Recruiter Mode.
  - Honor `prefers-reduced-motion: reduce` by rendering a static frame or skipping the animation loop cleanly.

### Explicitly Deferred to Part C
- `/api/contact` input validation, rate limiting, `AbortController` timeout, and `next.config.ts` security headers.

## 2. Applied Patterns & Prior Lessons
- **React 19 Hydration & Purity:** Use `useSyncExternalStore` or media-query subscription safely without synchronous `setState` inside `useEffect` (preventing `react-hooks/set-state-in-effect` eslint errors).
- **Resource Cleanup (`02-resilience-api.md`):** Cancel `requestAnimationFrame`, `setTimeout`, and window `mousemove`/`scroll`/`resize`/`matchMedia` listeners cleanly on unmount.

## 3. Exact Files to Create / Modify
| Action | Path | Purpose / Interface |
| :--- | :--- | :--- |
| Create | `src/components/SwarmCursors.tsx` | 60fps `requestAnimationFrame` multi-agent cursor overlay with intro burst, `[data-agent-target]` corner anchoring, idle mouse orbital swirl, and reduced-motion/Recruiter Mode guards |
| Modify | `src/components/ParticleBackground.tsx` | Switch dark mode particle strokes/nodes from cyan to subtle crimson and respect `prefers-reduced-motion` |
| Modify | `src/app/page.tsx` | Mount `<SwarmCursors />` |

## 4. Production & Security Guardrails (Tier-Filtered)
- **Accessibility (`05-infra-scale-ux.md`):** Respect `(prefers-reduced-motion: reduce)`, hide on mobile (`hidden md:block`), `aria-hidden="true"`, zero keyboard focus traps.
- **No Listener Leaks (`02-resilience-api.md`):** Clean `cancelAnimationFrame` and `removeEventListener` teardown.

## 5. Pre-Flight Security & Dependency Gate
- **New Dependencies:** None — pure React + TypeScript + `requestAnimationFrame` + inline SVG cursors.
- **Secret Handling:** None.

## 6. Verification Criteria
- [ ] `npx tsc --noEmit` and `npm run lint` pass with 0 errors.
- [ ] Switching to **Recruiter View / Light Mode** or enabling `prefers-reduced-motion` hides `SwarmCursors`.
- [ ] Hovering & clicking buttons/inputs/modals remains 100% unobstructed (`pointer-events-none`).
