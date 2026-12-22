# portfolio — User Manual

> **Version:** `v0.3.1` | **Tier:** `Tier 1` | **Synced:** 2026-12-22  
> **Visual Standard:** Roberta Sketchy Blueprint Engine

## 1. System Overview
Personal engineering portfolio (`tsakane.co.zw`) for **Stanford Tsakane Sithole** (BCom Honours in Information Systems, Midlands State University; Digital Banking & Merchant Services experience at Metbank). Serves technical recruiters, engineering leads, and collaborators with two cohesive modes:

## 2. System Architecture Map

![portfolio System Connector Map](diagrams/architecture.svg)

*Editable Excalidraw source:* [docs/diagrams/architecture.excalidraw](diagrams/architecture.excalidraw)

## 3. Illustrated User Flows

### Hero, Dual-Theme & CV Modal
**Step 01 (`goto` · `1440x900`):** Open TSakaneOS Dark Editorial landing view

![Step 01: Open TSakaneOS Dark Editorial landing view](manual-assets/step-01.png)

**Step 02 (`click` · `1440x900`):** Switch to high-contrast Recruiter View / Light Mode

![Step 02: Switch to high-contrast Recruiter View / Light Mode](manual-assets/step-02.png)

**Step 03 (`click` · `1440x900`):** Open interactive CV preview modal

![Step 03: Open interactive CV preview modal](manual-assets/step-03.png)

### Mocked Contact Dispatch Flow
**Step 04 (`goto` · `1440x900`):** Navigate to Secure Communication panel

![Step 04: Navigate to Secure Communication panel](manual-assets/step-04.png)

**Step 05 (`fill` · `1440x900`):** Fill recruiter name and contact fields

![Step 05: Fill recruiter name and contact fields](manual-assets/step-05.png)

**Step 06 (`fill` · `1440x900`):** Enter sender email address

![Step 06: Enter sender email address](manual-assets/step-06.png)

**Step 07 (`fill` · `1440x900`):** Enter inquiry message

![Step 07: Enter inquiry message](manual-assets/step-07.png)

**Step 08 (`click` · `1440x900`):** Submit inquiry (intercepted via mock_routes — zero Brevo emails sent)

![Step 08: Submit inquiry (intercepted via mock_routes — zero Brevo emails sent)](manual-assets/step-08.png)

**Step 09 (`wait` · `1440x900`):** Verify confirmation banner state

![Step 09: Verify confirmation banner state](manual-assets/step-09.png)

### Mobile Responsive & Smoke Suite
**Step 10 (`goto` · `390x844`):** Verify true 390x844 mobile layout via Playwright

![Step 10: Verify true 390x844 mobile layout via Playwright](manual-assets/step-10.png)

**Step 11 (`click` · `390x844`):** Open mobile navigation drawer

![Step 11: Open mobile navigation drawer](manual-assets/step-11.png)

**Step 12 (`cli_run` · `terminal`):** Run zero-dependency Node smoke test suite

![Step 12: Run zero-dependency Node smoke test suite](manual-assets/step-12.png)

## 4. Configuration & Environment

Required / optional environment variables (never commit values):
- `BREVO_API_KEY`

## 5. Troubleshooting

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| Storyboard capture skipped | Local app server offline & no `start_command` | Start dev server or pass `--base-url` |
| PDF missing `--theme` colors | Browser print background disabled | Compile via `roberta_cli.py manual --sync --pdf` |
