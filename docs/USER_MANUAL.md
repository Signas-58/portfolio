# portfolio — User Manual

> **Version:** `v0.4.0` | **Tier:** `Tier 1` | **Synced:** 2026-12-24  
> **Visual Standard:** Roberta Sketchy Blueprint Engine

## 1. System Overview
TSakaneOS (tsakane.co.zw): dual-theme Next.js engineering portfolio featuring a silent TS launch swarm, Blueprint wireframe reveals, clone-and-rewrite showcase grids, Flagship F.R.I.D.A.Y.

## 2. System Architecture Map

![portfolio System Connector Map](diagrams/architecture.svg)

*Editable Excalidraw source:* [docs/diagrams/architecture.excalidraw](diagrams/architecture.excalidraw)

## 3. Illustrated User Flows

### Hero, Dual-Theme & CV Modal
**Step 01 (`goto` · `1440x900`):** Open TSakaneOS Dark Editorial landing view with Replay & Recruiter controls

![Step 01: Open TSakaneOS Dark Editorial landing view with Replay & Recruiter controls](manual-assets/step-01.png)

**Step 02 (`click` · `1440x900`):** Switch to high-contrast Recruiter View / Light Mode

![Step 02: Switch to high-contrast Recruiter View / Light Mode](manual-assets/step-02.png)

**Step 03 (`click` · `1440x900`):** Trigger interactive CV preview modal

![Step 03: Trigger interactive CV preview modal](manual-assets/step-03.png)

**Step 04 (`wait` · `1440x900`):** Verify open CV modal with Download PDF control

![Step 04: Verify open CV modal with Download PDF control](manual-assets/step-04.png)

### Flagship Systems Architecture
**Step 05 (`goto` · `1440x900`):** Navigate to Flagship Deployment & Systems Matrix

![Step 05: Navigate to Flagship Deployment & Systems Matrix](manual-assets/step-05.png)

**Step 06 (`wait` · `1440x900`):** Settle section reveal before switching layer

![Step 06: Settle section reveal before switching layer](manual-assets/step-06.png)

**Step 07 (`click` · `1440x900`):** Select Layer L1 (Whisper STT & Hybrid Router)

![Step 07: Select Layer L1 (Whisper STT & Hybrid Router)](manual-assets/step-07.png)

**Step 08 (`wait` · `1440x900`):** Inspect F.R.I.D.A.Y. Layer L1 architecture breakdown & trade-offs

![Step 08: Inspect F.R.I.D.A.Y. Layer L1 architecture breakdown & trade-offs](manual-assets/step-08.png)

### My AI Lab — FRIDAY Terminal
**Step 09 (`goto` · `1440x900`):** Navigate to My AI Lab — FRIDAY Terminal Sandbox

![Step 09: Navigate to My AI Lab — FRIDAY Terminal Sandbox](manual-assets/step-09.png)

**Step 10 (`wait` · `1440x900`):** Verify interactive FRIDAY terminal & 6-query session guardrail

![Step 10: Verify interactive FRIDAY terminal & 6-query session guardrail](manual-assets/step-10.png)

### Mocked Contact Dispatch Flow
**Step 11 (`goto` · `1440x900`):** Navigate to Secure Communication panel

![Step 11: Navigate to Secure Communication panel](manual-assets/step-11.png)

**Step 12 (`fill` · `1440x900`):** Fill recruiter name and contact fields

![Step 12: Fill recruiter name and contact fields](manual-assets/step-12.png)

**Step 13 (`fill` · `1440x900`):** Enter sender email address

![Step 13: Enter sender email address](manual-assets/step-13.png)

**Step 14 (`fill` · `1440x900`):** Enter inquiry message

![Step 14: Enter inquiry message](manual-assets/step-14.png)

**Step 15 (`click` · `1440x900`):** Submit inquiry (intercepted via mock_routes — zero Brevo emails sent)

![Step 15: Submit inquiry (intercepted via mock_routes — zero Brevo emails sent)](manual-assets/step-15.png)

**Step 16 (`wait` · `1440x900`):** Wait for Transmission Received confirmation banner

![Step 16: Wait for Transmission Received confirmation banner](manual-assets/step-16.png)

**Step 17 (`wait` · `1440x900`):** Verify settled confirmation banner & reset control

![Step 17: Verify settled confirmation banner & reset control](manual-assets/step-17.png)

### Mobile Responsive & Smoke Suite
**Step 18 (`goto` · `390x844`):** Verify true 390x844 mobile layout via Playwright

![Step 18: Verify true 390x844 mobile layout via Playwright](manual-assets/step-18.png)

**Step 19 (`click` · `390x844`):** Open mobile navigation drawer

![Step 19: Open mobile navigation drawer](manual-assets/step-19.png)

**Step 20 (`cli_run` · `terminal`):** Run zero-dependency Node smoke test suite

![Step 20: Run zero-dependency Node smoke test suite](manual-assets/step-20.png)

## 4. Configuration & Environment

Required / optional environment variables (never commit values):
- `BREVO_API_KEY`

## 5. Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| Storyboard capture skipped | Local app server offline & no `start_command` | Start dev server or pass `--base-url` |
| PDF missing `--theme` colors | Browser print background disabled | Compile via `roberta_cli.py manual --sync --pdf` |
