# TsakaneOS Portfolio — Architecture Decision Records (`DECISIONS.md`)

> **Last Updated:** 2026-12-19
> **Managed by:** Roberta SE Toolkit

Use this log to record *why* key tools, patterns, or architectural choices were made so future parts and projects inherit the reasoning.

---

## ADR-001: Adopt Roberta SE Toolkit Workflow
- **Date:** 2026-12-18
- **Status:** Accepted
- **Decision:** Track requirements, architecture, phased plans (`Part A` → `Part N`), and progress inside `.se-context/`.
- **Rationale:** Prevents vibe-coding drift, keeps module boundaries explicit, and builds reusable engineering DNA across projects.
- **Alternatives Considered:** Ad-hoc prompting without persistent specs or decision logs.

---

## ADR-002: Dual-Theme Dark Editorial Systems-Architect & Recruiter Light Mode
- **Date:** 2026-12-19
- **Status:** Accepted
- **Decision:** Shift default Dark Mode to pitch-black (#050505), #0A0A0A cards, hairline border-white/10, and crimson (#EF4444) while keeping Recruiter View / Light Mode in high-contrast slate/blue (#f0f4f9 / #2563EB)
- **Rationale:** Differentiates tsakane.co.zw with a production engineering briefing feel while preserving familiar, ultra-legible corporate contrast for HR/banking recruiters
- **Alternatives Considered:** Uniform dark cyan glow only or crimson in both modes

---

## ADR-003: Element-Anchored SwarmCursors Overlay with Accessibility Guardrails
- **Date:** 2026-12-19
- **Status:** Accepted
- **Decision:** Build 60fps requestAnimationFrame SwarmCursors docking to visible [data-agent-target] corners and orbiting the idle pointer until scroll, disabled in Recruiter Mode, CV modal, mobile (<768px), and prefers-reduced-motion
- **Rationale:** Delivers interactive multi-agent assembly personality without drifting over body text or impeding recruiters and accessibility users
- **Alternatives Considered:** Always-on random sine-wave cursor drift
