# TsakaneOS Portfolio — Architecture (`ARCHITECTURE.md`)

> **Last Updated:** 2026-12-18  
> **Managed by:** Roberta SE Toolkit

## 1. System Overview
Next.js `16.4.2` (App Router + Turbopack) and React `19.3.0` application styled with Tailwind CSS v4, Framer Motion, and Lucide icons, deployed on Vercel at `tsakane.co.zw`.

## 2. Module Map & Boundaries
| Module | Responsibility | Entry Point / Key Files | Dependencies |
| :--- | :--- | :--- | :--- |
| **Theme & Shell** | Global tokens, dual-theme persistence (`theme-cyber` / `theme-recruiter`), security headers, OG metadata | `src/app/layout.tsx`, `src/app/globals.css`, `src/context/ThemeContext.tsx`, `src/app/page.tsx`, `next.config.ts` | React Context, Tailwind v4 |
| **Navigation & CV** | Top nav, Recruiter View toggle, mobile drawer, printable/downloadable CV modal | `src/components/Navbar.tsx`, `src/components/CVModal.tsx`, `public/Tsakane_Sithole_CV.pdf` | `ThemeContext`, Lucide |
| **Editorial Showcase** | Hero, MetricsBar, About, Experience, Flagship Deployment + Systems Matrix, ProjectModal, Skills | `Hero.tsx`, `MetricsBar.tsx`, `About.tsx`, `Experience.tsx`, `Projects.tsx`, `ProjectModal.tsx`, `Skills.tsx` | Framer Motion, `src/types/index.ts` |
| **Interactive Labs** | F.R.I.D.A.Y. simulated intent terminal & GitHub `@Signas-58` telemetry dashboard | `src/components/AILab.tsx`, `src/components/GithubDashboard.tsx` | GitHub Public API (client fetch) |
| **Contact & Brevo API** | Inquiry form UI + hardened server-side Brevo route (validation, honeypot, rate limit, timeout) | `src/components/Contact.tsx`, `src/app/api/contact/route.ts` | Brevo HTTP API (`BREVO_API_KEY`) |
| **Ambient Effects** | Crimson/blue canvas particles & 60fps element-anchored `SwarmCursors` overlay | `src/components/ParticleBackground.tsx`, `src/components/SwarmCursors.tsx` | `requestAnimationFrame`, `ThemeContext` |

## 3. Data & Execution Flow
1. **Page Render & Theme Hydration:** `ThemeProvider` reads `localStorage.tsakane_recruiter_mode` on mount and toggles `.theme-recruiter` on `<html>`, `<body>`, and root wrapper.
2. **Contact Dispatch:** `Contact.tsx` submits JSON (including hidden `companyWebsite` honeypot) to `POST /api/contact` → `route.ts` checks honeypot, enforces sliding-window IP rate limit (`429`), validates bounds & email regex (`400`), escapes HTML, calls `https://api.brevo.com/v3/smtp/email` with `BREVO_API_KEY` and an `8s` `AbortController` timeout (`504`), returning `{ success: true }` or structured JSON error, with a client `mailto:` fallback.

## 4. API Contracts & External Integrations
- **Internal Route:** `POST /api/contact` — `{ name, email, category, message }` → `{ success: true } | { error }`
- **External APIs:** Brevo Transactional Email API (`https://api.brevo.com/v3/smtp/email`), GitHub Users API (`https://api.github.com/users/Signas-58`)
- **Environment Variables:** `BREVO_API_KEY` (required on Vercel/local `.env.local`), `BREVO_SENDER_EMAIL` (optional override, defaults to `tsakane.1578@gmail.com`)

## 5. Known Constraints & Invariants
- Never hardcode `BREVO_API_KEY` or commit `.env.local`.
- Never reintroduce removed degree classification `(2.1)` / `Cert #11812`.
- Keep `CVModal` linked to `public/Tsakane_Sithole_CV.pdf` and preserve F.R.I.D.A.Y. 6-query lockout + 10 jokes.
- Keep Recruiter View / Light Mode clean, high-contrast, and free of cursor overlays.
