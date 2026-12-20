# TSakaneOS Portfolio — User Manual

> **Version:** `v0.3.0`  
> **Generated:** 2026-12-20  
> **Visual Style:** Roberta Blueprint Scribble-Sketch (`#0B192C` Navy + `#00F3FF` Cyan Ink)

## 1. Overview
**TSakaneOS** (`tsakane.co.zw`) is the interactive personal developer and Information Systems engineering portfolio of **Stanford Tsakane Sithole**. Built with Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS v4, and Framer Motion, it pairs a **Dark Editorial Systems-Architect** default canvas with an instant **Recruiter View / Light Mode** toggle.

---

## 2. System Architecture Map

![TSakaneOS System Connector Map](diagrams/architecture.svg)

*Editable Excalidraw source:* [docs/diagrams/architecture.excalidraw](diagrams/architecture.excalidraw)

---

## 3. Feature & UI Walkthroughs

### 3.1 Hero, Dual-Theme Switch & Navigation (Desktop `1440x900`)
![TSakaneOS Desktop Blueprint Sketch](sketches/desktop/01-home-sketch.png)

- **Dual-Theme Switch (`ThemeContext`):** Toggle between **Dark Editorial (`#050505` / `#EF4444`)** and **Recruiter View (`#f0f4f9` / `#2563EB`)** from the top navigation bar; selection persists across reloads via `localStorage.tsakane_recruiter_mode`.
- **SwarmCursors Overlay (`Agents: ON/OFF`):** Interactive 60fps cursor swarm that docks onto `[data-agent-target]` elements and orbits when idle; automatically disables in Recruiter Mode, mobile viewports, and `prefers-reduced-motion`.
- **CV Preview Modal (`CVModal.tsx`):** Opens `public/Tsakane_Sithole_CV.pdf` inline with print and direct download support.

### 3.2 Responsive Mobile Capture (`390x844`)
![TSakaneOS Mobile Blueprint Sketch](sketches/mobile/01-home-sketch.png)

### 3.3 Core Modules & API Endpoints
| Endpoint / Module | Purpose | Guardrails |
| :--- | :--- | :--- |
| `POST /api/contact` | Transactional inquiry dispatch via Brevo HTTP API | Field length & email validation (`400`), silent honeypot, per-IP rate limit (`429` + `Retry-After`), HTML escaping, `8s` `AbortController` timeout (`504`) |
| `GET /api/health` | Service liveness endpoint for uptime monitors | Returns `{ ok: true, service, status }` (`200`) with `Cache-Control: no-store` and zero leaked env metadata |
| `AILab.tsx` | Simulated F.R.I.D.A.Y. terminal Q&A sandbox | Guided Q&A, 10 alternating jokes, 6-query session lockout |
| `GithubDashboard.tsx` | Live `@Signas-58` telemetry from GitHub Users API | Client fetch with `8s` `AbortController` timeout + fallback state |

---

## 4. Configuration & Environment

Required and optional environment variables (set in `.env.local` locally or Vercel project settings — **never commit values**):

| Variable | Required | Purpose |
| :--- | :---: | :--- |
| `BREVO_API_KEY` | Yes | Server-side Brevo transactional email API key used by `POST /api/contact` |
| `BREVO_SENDER_EMAIL` | No | Optional verified sender override (defaults to configured portfolio email) |

### Common Commands
```powershell
# Development & Production
npm run dev
npm run build
npm run start

# Quality, Typecheck & Smoke Tests
npm run test
npx tsc --noEmit
npm run lint
```

---

## 5. Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| `POST /api/contact` returns `500 CONFIG_MISSING` | `BREVO_API_KEY` is missing in `.env.local` or Vercel env | Add `BREVO_API_KEY` and restart/redeploy |
| `POST /api/contact` returns `429 RATE_LIMITED` | More than 5 requests from the same IP within 60 seconds | Wait for the `Retry-After` interval before retrying |
| `POST /api/contact` returns `504 UPSTREAM_TIMEOUT` | Brevo upstream API exceeded the `8s` request timeout | Retry submission or use the direct `mailto:` fallback |
| GitHub stats stay on cached defaults | `api.github.com` rate-limited client IP or timed out (`8s`) | Fallback telemetry displays cleanly; reload after a short wait |
