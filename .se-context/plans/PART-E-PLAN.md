# TsakaneOS Portfolio — Part E Implementation Plan: Blueprint User Manual, AST Diagrams & Release

> **Status:** Completed & Verified  
> **Created:** 2026-12-20  
> **Managed by:** Roberta SE Toolkit

## 1. Module Scope & Boundaries
### Owned by Part E
1. **AST-Traced Blueprint Architecture Map:**
   - Run `roberta_cli.py diagram --path C:\Workspace\portfolio --out C:\Workspace\portfolio\docs\diagrams --name architecture --mode ast` to emit `architecture.svg` + editable `architecture.excalidraw` mapping pages/components → `/api/contact` & `/api/health` → `api.brevo.com` & `api.github.com`.
2. **Live Route Headless Captures & Blueprint UI Sketches (`desktop` + `mobile`):**
   - Start `portfolio` production server (`npm run start`) on an ephemeral localhost port, capture desktop (`1440x900`) and mobile (`390x844`) views via `roberta_cli.py capture --sketch`, verify mobile layout & API liveness (`GET /api/health` → `200`), then stop the server cleanly.
3. **Compile Illustrated User Manual & Export Standalone HTML / PDF:**
   - Write `docs/USER_MANUAL.md` embedding `diagrams/architecture.svg` and the captured Blueprint UI sketches (`sketches/*.png`), documenting routes, env variable names (never values), and verification commands.
   - Run `roberta_cli.py export-manual --path C:\Workspace\portfolio --pdf` to produce self-contained `docs/USER_MANUAL.html` and `docs/USER_MANUAL.pdf`.
4. **Release & SemVer Sync:**
   - Bump `portfolio` from `v0.2.2` → `v0.3.0` (`roberta_cli.py release --bump minor`) syncing `README.md`, `package.json`, and `.se-context/PROGRESS.md`, and run final `npm run test`, `tsc`, `lint`, and `audit --prod --tier 2` checks.
   - *(Ask user before pushing `portfolio` or running Next.js security upgrade if requested.)*

## 2. Exact Files to Create / Modify
| Action | Path | Purpose |
| :--- | :--- | :--- |
| Create | `docs/diagrams/architecture.svg` & `.excalidraw` | AST-traced Rough.js system connector map |
| Create | `docs/sketches/*.png` | Desktop (`1440x900`) & mobile (`390x844`) Blueprint UI wireframes |
| Create | `docs/USER_MANUAL.md`, `.html`, `.pdf` | Complete Blueprint User Manual & shareable PDF/HTML handouts |
| Modify | `README.md`, `package.json`, `.se-context/PROGRESS.md` | Bump `v0.2.2` → `v0.3.0` and log Part E |

## 3. Verification Criteria
- [ ] `GET /api/health` returns HTTP `200` on running `next start` server.
- [ ] `docs/diagrams/architecture.svg`, `docs/sketches/*-sketch.png`, `docs/USER_MANUAL.html`, and `docs/USER_MANUAL.pdf` exist and render cleanly.
- [ ] `npm run test`, `npx tsc --noEmit`, `npm run lint`, and `roberta_cli.py audit --path C:\Workspace\portfolio --prod --tier 2` all pass (`100/100`).
