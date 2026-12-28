# TSakaneOS — Personal Developer & Information Systems Portfolio

**Version:** `v0.4.3`

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-f43f5e?logo=framer)](https://www.framer.com/motion/)
[![System Status](https://img.shields.io/badge/Status-Production%20Ready-emerald)]()

<!-- ROBERTA:ABSTRACT:START -->
![Open TSakaneOS Dark Editorial landing view with Replay & Recruiter controls](./docs/manual-assets/step-01.png)

> TSakaneOS (tsakane.co.zw): dual-theme Next.js engineering portfolio featuring a silent TS launch swarm, Blueprint wireframe reveals, clone-and-rewrite showcase grids, Flagship F.R.I.D.A.Y.
> [Read the Full Illustrated Manual (Markdown)](./docs/USER_MANUAL.md) · [Download Blueprint PDF](./docs/USER_MANUAL.pdf)

### System Architecture
![portfolio System Connector Map](./docs/diagrams/architecture.svg)

### Key Workflows
| ① Flagship Systems Architecture | ② My AI Lab — FRIDAY Terminal |
| :---: | :---: |
| ![Inspect F.R.I.D.A.Y. Layer L1 architecture breakdown & trade-offs](./docs/manual-assets/step-08.png) | ![Verify interactive FRIDAY terminal & 6-query session guardrail](./docs/manual-assets/step-10.png) |
| *Inspect F.R.I.D.A.Y. Layer L1 architecture breakdown & trade-offs* | *Verify interactive FRIDAY terminal & 6-query session guardrail* |
<!-- ROBERTA:ABSTRACT:END -->

> **Interactive personal portfolio of Tsakane Sithole** — Information Systems graduate (Midlands State University) with Digital Banking & Merchant Services experience at Metbank. Engineered as a high-tech developer command center with dual-theme Recruiter Mode.

---

## ⚡ Key Highlights & Features

1. **Dual-Theme Engine (Dark Editorial & Recruiter View / Light Mode)**
   - **Dark Editorial Systems-Architect Mode (Default):** Pitch-black canvas (`#050505`), `#0A0A0A` hairline-bordered panels (`border-white/10`), crimson (`#EF4444`) accents, subtle crimson particle dust, and 60fps element-anchored **SwarmCursors** that swirl around the pointer when idle.
   - **Recruiter View / Light Mode:** Ultra-clean, high-contrast light slate + cobalt blue grid (`#f0f4f9` / `#2563EB`) designed for HR and talent acquisition managers to review qualifications, CV, and competencies distraction-free.

2. **Flagship Deployment Showcase & Systems Matrix**
   - Interactive Layer-by-Layer breakdown (`L0`–`L3`) highlighting **F.R.I.D.A.Y. AI Engine**, plus a filterable **Systems Matrix** grid (**DzidzaAI**, **Campus Safety Alert System**, **Banking Operations & POS Analytics**, **Kubernetes & Defensive Security Labs**, and **aegisBTC**).

3. **Brevo Transactional Contact API & Security Hardening**
   - Hardened `/api/contact` server route delivering direct inquiries to email via Brevo HTTP API (`BREVO_API_KEY`) with input validation, silent honeypot protection, rate limiting, `AbortController` timeouts, and response security headers (`X-Frame-Options`, `X-Content-Type-Options`, `CSP`).

4. **"My AI Lab" — FRIDAY Terminal Sandbox**
   - Interactive terminal preview allowing recruiters and visitors to query verified information regarding Tsakane's background, Metbank experience, and stack with built-in guardrails and rate-limiting.

5. **Live Developer Dashboard**
   - Telemetry linked with GitHub profile [`@Signas-58`](https://github.com/Signas-58) showing public repositories, active contributions, and language distribution.

6. **Interactive Curriculum Vitae & Print Support**
   - In-browser full CV preview modal with native print/PDF export capability.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, Turbopack, React 19)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with custom glassmorphism utilities
- **Motion:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/) + Custom Vector SVGs
- **Deployment Target:** [Vercel](https://vercel.com/) / `tsakane.co.zw`

---

## 📘 Blueprint Documentation & Health

- **Illustrated User Manual:** [docs/USER_MANUAL.md](docs/USER_MANUAL.md) · [Architecture Map](docs/diagrams/architecture.svg)
- **Health Endpoint:** `GET /api/health` (`Cache-Control: no-store`)
- **Smoke Tests:** `npm run test` (`node --test tests/smoke.test.mjs`)

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v20.0.0` or later
- npm or pnpm

### Installation

```bash
# Clone repository
git clone https://github.com/Signas-58/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the portfolio.

### Production Build

```bash
npm run build
npm run start
```

---

## 📬 Contact & Links

- **Portfolio:** [tsakane.co.zw](https://tsakane.co.zw)
- **GitHub:** [@Signas-58](https://github.com/Signas-58)
- **LinkedIn:** [Tsakane Sithole](https://www.linkedin.com/in/tsakane-sithole-b39276197)
- **Email:** `tsakane.1578@gmail.com`

© 2026 Tsakane Sithole. All rights reserved.

## Changelog










- **v0.4.3** (2026-12-28): Part L: Noticeable multi-layered card hover glow and cursor-tracking radial spotlight across Dark Editorial and Recruiter Light modes
- **v0.4.2** (2026-12-27): Part K: High-speed character-by-character typing and live Range-tracked caret across cards, BlueprintReveal, and rewritten CloneCardGrid cards
- **v0.4.1** (2026-12-25): Part J: 5s IntroSwarmSplash, slower deliberate cursor build pacing, strict cursor ownership over CloneCardGrid/BlueprintReveal, and live Figma wireframe flash
- **v0.4.0** (2026-12-24): Part G-I: silent TS IntroSwarmSplash, misaligned-to-snapped BlueprintReveal, CloneCardGrid highlight rewrites, navbar Replay control, and 80px Inquiry exclusion buffer
- **v0.3.2** (2026-12-24): Part G: Roberta v0.7.0 readable Blueprint Duotone system screenshots in README Abstract, Flagship Architecture + AI Lab storyboard flows, fixed CV modal highlight, and v0.3.2 Blueprint PDF manual.
- **v0.3.1** (2026-12-22): Part F: interactive Playwright storyboard (.se-context/manual-storyboard.json with mocked /api/contact), Rough.js CAD Title Block PDF manual, and cross-agent sync-rules (.windsurfrules, CODEX.md).
- **v0.3.0** (2026-12-20): Part D-E: added /api/health liveness endpoint, 8s timeout on GithubDashboard fetch, Node smoke tests, AST architecture diagram, live desktop/mobile Blueprint sketches, and standalone HTML/PDF User Manual.
- **v0.2.2** (2026-12-19): Update Contact inquiry placeholder name from Jane Doe to Tatenda Moyo
- **v0.2.1** (2026-12-19): Refine SwarmCursors staged Blank->Blur->Type reveal, Inquiry exclusion, Agents toggle, and mouse-anchored orbital swirl
- **v0.2.0** (2026-12-19): Dark editorial systems-architect redesign, Flagship Layer 0-3 showcase, Systems Matrix, SwarmCursors, and hardened Brevo contact API & security headers
