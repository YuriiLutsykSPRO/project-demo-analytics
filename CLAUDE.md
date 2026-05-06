# The Hub — Project Assurance Dashboard

Context handoff for any AI session continuing this work.

## What this is

A static marketing dashboard for **S·PRO** that uses real data from
**The Hub** (a multi-year, multi-platform engagement) to demonstrate
S·PRO's ability to maintain complex long-term projects. Target audience:
prospective clients — product owners, CEOs, managers.

The narrative spine is **AI-driven engineering** — AI is woven through
every pillar, not stapled on as a separate section.

## Pillars (priority order, locked)

1. AI-driven analysis (top, sets the spine)
2. Documentation state
3. Code health (SonarQube)
4. Regression test coverage
5. The S·PRO approach (closing CTA)

## Tech stack (locked)

- Static HTML / CSS / JS — no build step
- Chart.js 4.4.4 via CDN
- Inter + JetBrains Mono via Google Fonts
- Files: `dashboard/index.html`, `dashboard/assets/styles.css`, `dashboard/assets/app.js`
- Deployable to GitHub Pages or any static host

## Source data (do not fabricate — pull from these)

All numbers come from three files in this folder:
- `HUB SonarQube Report.pdf` (2026-05-05) — code health
- `2026-05-04-eboard-summary-success-coverage.pdf` — regression results
- `eBoard_Gap_Analysis_Compact.docx` — documentation gap analysis

No time-series exists in source — current-state snapshots only.

## Key numbers (cite verbatim when updating)

**SonarQube (4 repos, 119,675 LoC total)**
| Repo | LoC | Bugs | Vulns | Smells | M/R/S |
|---|---|---|---|---|---|
| hub-v2-telegraph | 5,170 | 2 | 0 | 26 | A/E/A |
| hub-v2-backend | 32,138 | 43 | 0 | 278 | A/D/A |
| hub-v2-admin | 18,891 | 26 | 0 | 490 | A/E/A |
| hub-v3-webapp | 63,476 | 167 | 0 | 1,589 | A/C/A |
| **Total** | **119,675** | **238** | **0** | **2,383** | — |

All four rated **A on Maintainability and Security**. Pipeline: SonarQube
Community 25.9, runs on every MR + push to develop/master.

**Regression (3 Claude QA sessions: 2026-03-23, 2026-03-26, 2026-04-15)**
- 287 tests in Testomatio · 8 sub-suites
- 59 ACs executed: 45 pass / 2 fail / 12 blocked
- 76.3% raw pass rate · 95.7% excl. blocked · 3.4% defect density
- 5/8 sub-suites touched (62.5%)
- 2 bugs filed (Auto-Pop & Read-Only sub-suite)

**Documentation (eBoard gap analysis)**
- 376 total tests · 7 Confluence pages
- 89 v1.0 / 287 v1.1 distribution
- 41 undocumented tests (10.9%)
- 2 CRITICAL gaps: View Board – Mobile (0/7 reqs), Fullscreen Table Formatting (no spec page)

## Design direction (locked)

- Bold/marketing aesthetic (not enterprise dashboard)
- Dark theme: `#07080d` → `#0b0d16`
- Accent gradient: violet `#7c3aed` → cyan `#06b6d4`
- S·PRO accent (the dot in the wordmark): coral `#f43f5e`
- Fonts: Inter (body/headings), JetBrains Mono (code/labels)
- Light interactivity: animated counters, scroll-reveal, animated bars, two floating gradient orbs in hero

## Decisions made (don't relitigate)

- Dashboard lives at `dashboard/` (subfolder of `project-demo-analytics`)
- Single-page scroll narrative, no drill-down detail views
- Real numbers only, never fabricated trends
- Hub project name is OK to display publicly
- "Three Claude QA sessions across six weeks — reconciled into one report" is the locked framing for section 04
- AI is the **spine**, not a separate sidebar — every section calls back to AI evidence

## How to preview locally

```bash
cd dashboard
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy paths (recommended order)

1. **Netlify Drop** — drag `dashboard/` onto https://app.netlify.com/drop. URL in 60s.
2. **GitHub Pages** — `git init` → push → enable Pages on `/` of `main`.
   URL: `https://<user>.github.io/<repo>/dashboard/`

## Open polish items (low priority)

- `mailto:hello@s-pro.io` in CTA is a placeholder — verify the inbox exists.
- S·PRO mark is rendered as a text wordmark `S●PRO`. Drop a real SVG into
  `dashboard/assets/` and update `index.html` to swap.
- "Live snapshot" eyebrow leans marketing. Change to "Snapshot · 2026-05-04"
  for stricter honesty if needed.

## How to continue

1. Read this file.
2. Read `dashboard/index.html` for current copy and structure.
3. Cross-reference any updated number against the three source files.
4. Match the existing tone — confident, evidence-led, AI-as-spine.
