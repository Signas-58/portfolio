# TsakaneOS Portfolio — Specification (`SPEC.md`)

> **Initialized:** 2026-12-18  
> **Project Tier:** Tier 1 (Portfolio / Static + Contact API) with Tier 2 API Resilience  
> **Managed by:** Roberta SE Toolkit

## 1. Problem Statement & Vision
Personal engineering portfolio (`tsakane.co.zw`) for **Stanford Tsakane Sithole** (BCom Honours in Information Systems, Midlands State University; Digital Banking & Merchant Services experience at Metbank). Serves technical recruiters, engineering leads, and collaborators with two cohesive modes:
- **Dark Editorial Systems-Architect Mode:** Pitch-black (`#050505`) + crimson (`#EF4444`) high-contrast architectural briefing featuring interactive layered system breakdowns, filterable Systems Matrix, live F.R.I.D.A.Y. interactive terminal, GitHub telemetry, and 60fps element-aware `SwarmCursors`.
- **Recruiter View / Light Mode:** Clean, distraction-free light slate + cobalt blue grid (`#f0f4f9` / `#2563EB`) optimized for HR scanning, CV preview/download, and direct Brevo inquiry dispatch.

## 2. Core Functional Requirements
- [x] **REQ-01:** Dual-theme support (`Dark Editorial` & `Recruiter View / Light Mode`) persisted via `localStorage` in `ThemeContext`.
- [x] **REQ-02:** Official CV preview modal (`CVModal.tsx`) and direct download (`public/Tsakane_Sithole_CV.pdf`).
- [x] **REQ-03:** Interactive F.R.I.D.A.Y. Terminal (`AILab.tsx`) with practical Q&A, 10 alternating jokes, and 6-query session lockout (jokes/help exempt).
- [x] **REQ-04:** Brevo-backed transactional email contact endpoint (`/api/contact`) with `replyTo` and client `mailto:` fallback.
- [x] **REQ-05:** Dark Editorial Systems-Architect redesign (`#050505` + `#EF4444`), Flagship Deployment interactive Layer 0–3 showcase, and filterable Systems Matrix while preserving all existing sections & Recruiter Mode.
- [x] **REQ-06:** Multi-agent `SwarmCursors` overlay with `data-agent-target` anchoring, idle orbital swirl around mouse pointer, and automatic disablement in Recruiter Mode, mobile viewports, and `prefers-reduced-motion`.
- [x] **REQ-07:** `/api/contact` input validation, rate limiting, explicit `AbortController` timeout, and security headers in `next.config.ts`.

## 3. Non-Functional Requirements
- **Security:** Zero hardcoded secrets (`BREVO_API_KEY` via env only), HTML escaping in emails, security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `CSP`).
- **Modularity:** Clear separation across decoupled parts (`Part A` → `Part B` → `Part C`).
- **Accessibility & UX:** Keyboard-accessible tabs/filters, `prefers-reduced-motion` support, responsive `390x844` mobile layout, high-contrast Recruiter View preserved.

## 4. Acceptance Criteria
- [ ] All 3 parts (`Part A`, `Part B`, `Part C`) verified cleanly with TypeScript (`tsc --noEmit`), Next.js production build, and runtime inspection.
- [ ] `.se-context/ARCHITECTURE.md`, `PROGRESS.md`, and `DECISIONS.md` reflect the current codebase.
