# TsakaneOS Portfolio — Part A Implementation Plan: Dark Editorial Systems-Architect Theme & Layered Showcase

> **Status:** Completed & Verified (`tsc --noEmit` + `eslint` 0 errors)  
> **Created:** 2026-12-18  
> **Managed by:** Roberta SE Toolkit

## 0. Overall 3-Part Roadmap
- **Part A (Current):** Editorial Layout, Pitch-Black (`#050505`) + Crimson (`#EF4444`) Dark Theme Tokens, Hero Identity Card, Flagship Deployment Layer 0–3 Showcase, Systems Matrix, and full-site theme harmonization (while keeping Recruiter View / Light Mode crisp blue).
- **Part B:** `src/components/SwarmCursors.tsx` (intro burst + `data-agent-target` element-anchoring + idle mouse orbital swirl + scroll resume + `prefers-reduced-motion` & Recruiter Mode disabling) + ambient particle polish.
- **Part C:** `/api/contact` production hardening (strict input validation, rate limiting, `AbortController` timeout, honeypot), security headers in `next.config.ts`, keyboard/mobile `390x844` audit, optional crimson OG banner sync, and full build verification.

## 1. Module Scope & Boundaries
### Owned by Part A
- **Theme Tokens & Editorial CSS (`src/app/globals.css`, `src/context/ThemeContext.tsx`, `src/app/page.tsx`):**
  - Transition dark mode (`.theme-cyber` / `:root`) from neon-cyan (`#030712` / `#00f3ff`) to Pitch-Black (`#050505`) + `#0A0A0A` surfaces, hairline `rgba(255,255,255,0.1)` borders, stark `#F8FAFC` headings, `#A1A1AA` secondary copy, and sharp crimson (`#EF4444` / `#DC2626`) highlights + subtle crimson grid.
  - Keep **Recruiter View / Light Mode** (`.theme-recruiter`, `#f0f4f9`, `#2563EB`) intact and crisp across all redesigned sections.
- **Editorial Hero (`src/components/Hero.tsx`):**
  - Massive outlined background `PORTFOLIO` display typography behind `Hello, I'm Tsakane.`.
  - Clean 2-column architectural layout: left column with role/credential pills (`BCom Info Systems`, `Metbank Ops`, `FRIDAY AI`, `Harare/Gweru, ZW`), concise summary, and CTAs (`Explore Architecture`, `Contact`, `Download CV (PDF)`, `Preview Online`); right column with stylized **TSAKANE.OS System Identity Card** (photo-ready slot + floating role telemetry cards).
- **Shared Section Consistency & Existing Features:**
  - Update `Navbar.tsx`, `MetricsBar.tsx`, `About.tsx` (Background & Philosophy), `Experience.tsx`, `AILab.tsx` (keep F.R.I.D.A.Y. logic/jokes/lockout untouched, restyle dark mode to `#0A0A0A` + crimson), `GithubDashboard.tsx`, `Skills.tsx`, `Contact.tsx` ("Let's Architect Something Extraordinary." + Brevo `/api/contact` preserved), and `Footer.tsx`.
- **Flagship Deployment + Systems Matrix (`src/components/Projects.tsx`, `src/components/ProjectModal.tsx`, `src/types/index.ts`):**
  - Add an interactive **Flagship Deployment** showcase at the top of Projects featuring **FRIDAY AI Assistant** with telemetry callouts and keyboard-accessible **Layer 0 – Layer 3** tabs (`L0: Voice & VAD`, `L1: Whisper & Intent`, `L2: Tool Execution`, `L3: Guardrails & Telemetry`) that swap module architecture and trade-offs live.
  - Upgrade the grid below into **The Systems Matrix** with filter pills (`All Systems`, `AI & Automation`, `Web & Systems`, `Data & Security`) and hairline `#0A0A0A` cards that still open the rich `ProjectModal` case study.
  - Tag key cards/headers with `data-agent-target` attributes so Part B's `SwarmCursors` can cleanly anchor to them.

### Explicitly Deferred to Later Parts
- `SwarmCursors.tsx` animation overlay and `ParticleBackground.tsx` crimson adjustments (**Part B**).
- `/api/contact` validation/rate-limiting/timeout, `next.config.ts` security headers, and `og-image.jpg` update (**Part C**).

## 2. Applied Patterns & Prior Lessons
- **Preserve Existing Contrast Fixes:** All Recruiter View text uses `text-slate-900` / `text-slate-800` / `text-blue-700` with `placeholder:text-slate-500` so nothing looks washed out.
- **Keep `scroll-mt-20`** on every section so sticky `Navbar` never clips headings.
- **Data Integrity:** Keep verified GitHub URLs (`Signas-58`), LinkedIn (`tsakane-sithole-b39276197`), `tsakane.1578@gmail.com`, `tsakane.co.zw`, `/Tsakane_Sithole_CV.pdf`, and omit `(2.1)` / `Cert #11812`.

## 3. Exact Files to Create / Modify
| Action | Path | Purpose / Interface |
| :--- | :--- | :--- |
| Modify | `src/app/globals.css` | Dark editorial CSS vars (`#050505`, `#0A0A0A`, `#EF4444`), `.cyber-grid`, `.editorial-outline-text`, `.btn-cyber-primary` crimson styling while preserving `.theme-recruiter` |
| Modify | `src/context/ThemeContext.tsx` | Update dark wrapper background `bg-[#050505]` |
| Modify | `src/app/page.tsx` | Update `<main>` dark background `bg-[#050505]` |
| Modify | `src/types/index.ts` | Add optional `ArchitectureLayer` interface for Flagship Deployment layer tabs |
| Modify | `src/components/Navbar.tsx` | Hairline border (`border-white/10`), crimson dark accents (`#EF4444`), keep `Recruiter View / Light Mode` & `View CV` |
| Modify | `src/components/Hero.tsx` | Outlined `PORTFOLIO` backdrop, `Hello, I'm Tsakane.`, 2-col architectural layout + photo-ready identity card + `data-agent-target` hooks |
| Modify | `src/components/MetricsBar.tsx`, `About.tsx`, `Experience.tsx`, `Skills.tsx`, `GithubDashboard.tsx`, `AILab.tsx`, `Footer.tsx` | Harmonize dark mode to `#0A0A0A` cards, `border-white/10`, crimson highlights; preserve all logic & Recruiter Mode |
| Modify | `src/components/Projects.tsx`, `ProjectModal.tsx` | Flagship Deployment interactive Layer 0–3 showcase + Systems Matrix filter grid + crimson dark modal styling |
| Modify | `src/components/Contact.tsx` | Editorial *"Let's Architect Something Extraordinary."* header + crimson dark styling, keeping Brevo `/api/contact` integration untouched |

## 4. Production & Security Guardrails (Checklist-Aligned)
- **UX & Accessibility (`05-infra-scale-ux.md`):** Keyboard-accessible layer tabs (`role="tablist"`, `role="tab"`, `aria-selected`) and filter buttons; no horizontal overflow from giant `PORTFOLIO` display text (`overflow-x-clip` / responsive clamp sizing); verified at `390x844`.
- **Secrets (`01-security-hardening.md`):** No changes to env handling; zero keys in client components.

## 5. Pre-Flight Security & Dependency Gate
- **New Dependencies:** None — uses existing Next.js 16, React 19, Tailwind CSS v4, Framer Motion, and Lucide React.
- **Secret Handling:** Zero secrets touched in Part A.

## 6. Verification Criteria
- [ ] `npx tsc --noEmit` exits with code 0.
- [ ] Dark Editorial theme renders `#050505` / `#0A0A0A` / `#EF4444` across all sections with Flagship Layer 0–3 tab switching and Systems Matrix filtering working.
- [ ] Toggling **Recruiter View / Light Mode** restores the crisp blue `#f0f4f9` workstation theme with high contrast everywhere.
- [ ] `AILab` (F.R.I.D.A.Y.), `GithubDashboard`, `CVModal`, and `/api/contact` continue working without regression.
