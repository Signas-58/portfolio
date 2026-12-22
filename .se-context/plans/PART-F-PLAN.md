# TsakaneOS Portfolio — Part F Implementation Plan: Interactive `v0.5.0` Storyboard & Sketchy Blueprint Manual

> **Status:** Completed & Verified  
> **Created:** 2026-12-23  
> **Managed by:** Roberta SE Toolkit (`v0.5.0`)

## 1. Module Scope & Boundaries
### Owned by Part F
1. **Interactive Storyboard (`.se-context/manual-storyboard.json`):**
   - Configures `base_url` (`http://127.0.0.1:3199`), `start_command` (or clean `next start`), and `mock_routes` intercepting `POST **/api/contact` (`200 { success: true, mocked: true }`) so **zero real Brevo emails** are sent during captures!
   - Defines 4 rich flows covering both Web & CLI:
     - **Flow 1 (`desktop`):** Home Hero & Dual-Theme Recruiter View toggle → Open CV Preview Modal (`highlight` DOM bounding boxes with numbered circular badges `1`, `2`, `3`).
     - **Flow 2 (`desktop`):** Scroll to `#contact` → Fill Name, Email, Message → Submit mocked `/api/contact` → Capture confirmation state.
     - **Flow 3 (`mobile` `390x844`):** Mobile viewport capture + open mobile navigation drawer (`button[aria-label='Toggle menu']`).
     - **Flow 4 (`cli_run`):** Capture styled terminal run of `node --test tests/smoke.test.mjs`.
2. **Execute `roberta_cli.py manual --sync --pdf --theme blueprint` (plus `--theme paper` export):**
   - Runs AST diagram generation (`docs/diagrams/architecture.svg`), Playwright multi-step storyboard capture (`docs/manual-assets/step-01..07.png`), Rough.js `docs/USER_MANUAL.html`, and Playwright vector `docs/USER_MANUAL.pdf` (plus ink-saver `docs/USER_MANUAL-paper.pdf` if desired or standard `USER_MANUAL.pdf`).
   - Also runs `roberta_cli.py sync-rules --path C:\Workspace\portfolio` so `AGENTS.md`, `.windsurfrules`, and `CODEX.md` stay synced cleanly across agents.
3. **Verify & Sync:**
   - Visually inspect captured `step-XX.png` Blueprint sketches and `USER_MANUAL.html`/`.pdf`.
   - Update `.se-context/PROGRESS.md` and `README.md` (`v0.3.0` → `v0.3.1` patch bump), verify `npm run test` + `audit --prod --tier 2` (`100/100`), and push if approved.

## 2. Exact Files to Create / Modify
| Action | Path | Purpose |
| :--- | :--- | :--- |
| Create | `.se-context/manual-storyboard.json` | 4-flow interactive Web + CLI storyboard with mocked `/api/contact` |
| Create/Update | `docs/manual-assets/*`, `docs/USER_MANUAL.md`, `.html`, `.pdf` | Annotated `v0.5.0` Rough.js Blueprint manual & step sketches |
| Create | `.windsurfrules`, `CODEX.md` (and updated `AGENTS.md`) | Cross-agent rule sync via `sync-rules` |
| Modify | `README.md`, `package.json`, `.se-context/PROGRESS.md` | Patch bump `v0.3.1` & living progress sync |

## 3. Production & Security Guardrails
- **Zero Live Brevo API Calls (`06-ai-safety-guardrails` / `mock_routes`):** `POST **/api/contact` is intercepted deterministically by Playwright `page.route()`.
- **Zero Orphaned Dev Servers:** Local server runs on `127.0.0.1` and is torn down via Windows `taskkill /F /T /PID` in `finally`.

## 4. Verification Criteria
- [ ] All storyboard steps capture cleanly with numbered callouts (`1`, `2`, `3`) and zero real Brevo emails sent.
- [ ] `docs/USER_MANUAL.html` & `docs/USER_MANUAL.pdf` render with CAD Title Block + inline Rough.js borders.
- [ ] `npm run test` and `roberta_cli.py audit --path C:\Workspace\portfolio --prod --tier 2` pass (`100/100`).
