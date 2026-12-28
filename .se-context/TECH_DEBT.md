# TsakaneOS Portfolio — Technical Debt Register (`TECH_DEBT.md`)

> **Last Updated:** 2026-12-28  
> **Managed by:** Roberta SE Toolkit

Track intentional shortcuts, deferred refactors, and production hardening follow-ups here so debt stays visible and prioritized.

| ID | Area | Severity | Description | Target Part / Milestone | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TD-001 | Dependencies / Security | High | `next@16.4.2` triggered Next.js `SecurityFatalError` vulnerability advisory check during `next build`. Upgraded cleanly to `next@16.5.3` (`experimental.agentUpgrade: "security"`). | Merged into main (`v0.4.3`) | Resolved |
| TD-002 | API Rate Limiting | Low | `/api/contact` sliding-window rate limiter uses bounded in-memory `Map` (protects warm Vercel instances; resets on cold starts without external Redis). Acceptable for Tier 1 portfolio traffic. | Future Scale | Accepted |
| TD-003 | Image Optimization | Low | `GithubDashboard.tsx` renders external GitHub avatar using `<img>` (warns `@next/next/no-img-element`). Could migrate to `next/image` with `remotePatterns`. | Future Polish | Open |
