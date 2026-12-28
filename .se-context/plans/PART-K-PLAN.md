# TsakaneOS Portfolio — Part K Implementation Plan: High-Speed Character-by-Character Typing & Live Range Caret

> **Status:** Completed & Verified  
> **Created:** 2026-12-27  
> **Managed by:** Roberta SE Toolkit (`v0.4.1` local base)

---

## 1. Goal & Scope
Replace the horizontal `clip-path` wipe illusion in `typing` stage with unmistakable **super-speed character-by-character typing** so copy visibly types into existence from empty rather than looking pre-rendered:

### Owned by Part K
1. **High-Speed DOM Typewriter Engine & Range Caret (`src/components/SwarmCursors.tsx`):**
   - When a `[data-agent-target]` enters `activeBuilding` (`blank -> blur -> typing -> built`):
     - Snapshot layout `minHeight` so container height never jumps while typing.
     - Collect leaf `Text` nodes inside that element via `TreeWalker` (skipping `<input>`, `<textarea>`, `<select>`, `<script>`, `<style>`, `[aria-hidden="true"]`, and unbuilt nested `[data-agent-target]` descendants).
     - Clear text nodes (`nodeValue = ''`) before `'typing'` begins so copy never appears pre-rendered underneath.
     - During `'typing'` (~`950ms–1550ms` super-speed burst): advance typed character budget smoothly across every RAF tick (`charCount` proportional to elapsed progress), visibly typing text character-by-character left-to-right across lines.
     - Measure the active end-character `Range.getBoundingClientRect()` to render crisp glowing typing carets (`[data-typing-caret]`) right at the active character edge and guide the lead SwarmCursor along the line being typed.
     - On `'built'`, click inside target, unmount, Recruiter Mode, `Agents: OFF`, or `< 768px` mobile: immediately restore exact `fullText` values, hide carets, and clear `minHeight`.
2. **Sharp Typing Visibility (`src/app/globals.css`):**
   - Remove the `clip-path` sliding wipe during `'typing'` (`opacity: 1; filter: none; clip-path: none` on `> *`) so character-by-character typing is crisp and unmistakable.
3. **Sync `BlueprintReveal.tsx` & `CloneCardGrid.tsx`:**
   - `BlueprintReveal.tsx`: keep text crisp (`opacity: 1`) during `'reflow'` (`typing`) while SwarmCursors types its heading/copy at super speed after snapping flush.
   - `CloneCardGrid.tsx`: fade temporary clone overlay away at start of `'rewriting'` (`typing`) so SwarmCursors visibly types each rewritten card's real title, summary, and metrics into existence.

---

## 2. Exact Files to Modify
| Action | Path | Change |
| :--- | :--- | :--- |
| Modify | `src/components/SwarmCursors.tsx` | DOM `TreeWalker` typewriter sessions, `minHeight` locking, `[data-typing-caret]` `Range` tracking, click-to-complete & restore guards |
| Modify | `src/app/globals.css` | Reveal `typing` containers sharply (`clip-path: none`, `opacity: 1`) so char-by-char typing replaces curtain wipe |
| Modify | `src/components/BlueprintReveal.tsx` | Align container opacity during `'boxed'`/`'snapping'`/`'reflow'` cleanly with live DOM typing |
| Modify | `src/components/CloneCardGrid.tsx` | Clear clone overlays cleanly as `'rewriting'` begins so real slot text visibly types in |

---

## 3. Guardrails (`05-infra-scale-ux.md`)
- **Zero Layout Shift / Zero Stuck Empty Text:** Lock `minHeight` only while typing and restore exact original `Text.nodeValue` on `'built'`, unmount, mode toggle, mobile `< 768px`, or direct user click inside the card.
- **Form Safety:** `[data-swarm-exclude]` (`Dispatch an Inquiry`) and `<input>`/`<textarea>`/`<select>` elements are never touched.

---

## 4. Verification Criteria (Local Before Push)
1. `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `npm.cmd test`, and `npm.cmd run build` exit `0`.
2. Headless Edge telemetry confirms active targets start empty (`textContent.length < fullLength`) during early `'typing'`, progressively increase character count (`t1 < t2 < full`) with `[data-typing-caret]` visible at non-zero coordinates, and restore `100%` of text on `'built'` with `errors: []`.
3. Restart local `http://localhost:3000` preview for visual verification before any commit/push.
