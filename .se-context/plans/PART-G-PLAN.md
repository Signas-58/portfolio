# TsakaneOS Portfolio — Part G Implementation Plan: Readable Blueprint System Screenshots & README Abstract (`Roberta v0.7.0`)

> **Status:** Completed & Verified  
> **Created:** 2026-12-23  
> **Project Tier:** Tier 2 (Full-Stack Next.js / Brevo API + Security Hardening)  
> **Managed by:** Roberta SE Toolkit (`v0.7.0`)

---

## 1. Module Scope & Boundaries

### Owned by Part G (`C:\Workspace\portfolio`)
1. **Upgrade Storyboard for Readable Blueprint System Showcase (`.se-context/manual-storyboard.json`):**
   - Set concise top-level `"abstract"` summarizing **TSakaneOS** (`tsakane.co.zw`), dual Dark Editorial / Recruiter Mode, Flagship Architecture & AI Lab, and hardened `/api/contact`.
   - Keep `mock_routes` intercepting `POST **/api/contact` (`0` live Brevo emails triggered).
   - Fix **Step 03** (`Open interactive CV preview modal`) highlight selector from the obscured navbar trigger to `"a[href='/Tsakane_Sithole_CV.pdf'][download]"` so Roberta draws a clean cyan doodle circle around the actual open modal control without clipping text.
   - Add a **Systems Matrix & AI Lab** desktop flow navigating to `/#projects` (`click` `#tab-layer-1`) and `/#ai-lab` so the portfolio showcases Tsakane's engineered systems cleanly alongside Hero, Recruiter View, Mocked Contact Dispatch, and `390x844` Mobile Drawer.
   - Tag `featured_in_readme`:
     - **`"hero"`** $\rightarrow$ Step 01 (`TSakaneOS Dark Editorial Hero & Mode Toggle`)
     - **`"highlight"` #1** $\rightarrow$ Flagship Architecture Layer Showcase (`/#projects` — readable Blueprint Duotone screenshot of Tsakane's systems)
     - **`"highlight"` #2** $\rightarrow$ Mocked Contact Confirmation or `390x844` Mobile Drawer (readable Blueprint doodle callouts)
2. **Non-Destructive GitHub README Abstract + Recompiled Full Book (`README.md` + `docs/USER_MANUAL.*`):**
   - Bump `portfolio` from **`v0.3.1` → `v0.3.2`** (`patch` — documentation & visual manual upgrade) first so `USER_MANUAL.pdf` reflects `v0.3.2` on its cover CAD Title Block.
   - Run `roberta_cli.py manual --sync --path C:\Workspace\portfolio --pdf --theme blueprint` (powered by global **Roberta `v0.7.0`**) so:
     - **The Abstract (`README.md`)** inserts/updates `<!-- ROBERTA:ABSTRACT:START --> ... <!-- ROBERTA:ABSTRACT:END -->` cleanly below badges (`Hero` screenshot + concise abstract + links to `./docs/USER_MANUAL.md` and `./docs/USER_MANUAL.pdf` + `architecture.svg` Connector Map + 2-column System Workflow screenshots) while preserving all existing Highlights, Tech Stack, Getting Started, and Changelog sections.
     - **The Full Book (`docs/USER_MANUAL.md`, `.html`, `.pdf`)** regenerates every desktop, mobile, and CLI step using `v0.7.0`'s crisp readable Blueprint Duotone luminance renderer, seeded doodle loops, and curved Bézier arrows.
3. **Rule Sync & Tier 2 Verification:**
   - Re-verify `sync-rules --path C:\Workspace\portfolio --targets .windsurfrules CODEX.md --check --strict` (without modifying `AGENTS.md`).
   - Visually inspect re-rendered `step-01.png`, `step-02.png`, `step-03.png`, `#projects`, `step-09`, and `step-11` (`390x844`) at crisp scale to verify 100% text legibility and clean doodle wrapping.
   - Verify `npm.cmd run test` (`4/4`), `npx.cmd tsc --noEmit`, `npm.cmd run lint`, and `roberta_cli.py audit --path C:\Workspace\portfolio --prod --tier 2` (`100/100`).

### Deferred
- Any Next.js application source edits or package version upgrades (`TD-001` `next@16.4.2` advisory stays deferred unless explicitly requested).

---

## 2. Exact Files to Modify / Regenerate

| Action | Path | Purpose |
| :--- | :--- | :--- |
| Modify | `.se-context/manual-storyboard.json` | Add `"abstract"`, fix Step 03 modal highlight, add `/#projects` + `/#ai-lab` system step, and tag `featured_in_readme` (`"hero"` + 2 `"highlight"` steps) |
| Modify | `.se-context/plans/PART-G-PLAN.md` | Mark completed after verification |
| Modify (via `release`) | `README.md`, `package.json`, `.se-context/PROGRESS.md` | Bump `v0.3.1` → `v0.3.2` and preserve existing sections while injecting `ROBERTA:ABSTRACT` |
| Regenerate (via `manual --sync`) | `docs/manual-assets/*`, `docs/diagrams/*`, `docs/USER_MANUAL.*` | Readable Blueprint Duotone + doodle-annotated system screenshots & `v0.3.2` Rough.js PDF |

---

## 3. Applied Patterns & Guardrails
- **Hermetic Captures:** `mock_routes` intercepts `POST **/api/contact` (`0` Brevo emails sent).
- **Non-Destructive Abstract:** `README.md` only injects inside `<!-- ROBERTA:ABSTRACT:START/END -->` right below badge shields; Next.js `AGENTS.md` stays untouched.
- **No Unintended Code Edits:** Zero changes to `src/` application components (`4/4` smoke suite intact).

---

## 4. Verification Criteria
- [ ] Visual inspection confirms all small text (Hero subtitle, Recruiter cards, CV modal bullets, Contact fields, Systems layers, `390x844` mobile menu) is crisp and readable on `#0D213D` Blueprint surfaces with cyan doodle circles wrapping cleanly outside labels.
- [ ] `README.md` displays the Hero Blueprint sketch, static `architecture.svg`, 2-column System Workflow screenshots, and links to `./docs/USER_MANUAL.md` and `./docs/USER_MANUAL.pdf`.
- [ ] `npm.cmd run test` (`4/4`), `npx.cmd tsc --noEmit`, `npm.cmd run lint`, `audit --prod --tier 2` (`100/100`), and `sync-rules --check --strict` all pass cleanly.
