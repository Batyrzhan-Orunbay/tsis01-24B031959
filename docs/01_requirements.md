# 01 — Requirements baseline and Agile plan

The machine-readable list is in [`requirements.csv`](requirements.csv); this file explains it. IDs are stable and are used in `tests.csv`, the design document and commit messages.

## Target audience

| Audience | What they want |
|---|---|
| KBTU teachers (assessors) | Check the required content, the engineering process and the quality of the site |
| Recruiters / internship employers | Quickly see my education, skills and projects, and contact me |
| Fellow students and teammates | Find my projects and GitHub profile |
| Kazakh-, Russian- and English-speaking visitors | Read everything in their own language |

## User goals

1. Understand who I am in under 30 seconds (intro: name, major, university, photo).
2. See education, completed subjects and projects with real links.
3. Read the site in Kazakh, Russian or English and switch at any time.
4. Contact me without me exposing unnecessary personal data.
5. Use the site comfortably on a phone, with a keyboard or a screen reader.

## Scope

**In scope:** one-page personal website (`src/index.html`) with 8 sections — intro, education, subjects, activities, projects, plans, contact, privacy; a custom 404 page; three languages (kk, ru, en); responsive layout; mailto contact form with client-side validation; deployment to an InfinityFree free subdomain over HTTPS.

**Out of scope / exclusions:** login and authentication, database, PHP or any server code, cookies set by the site itself (the host may set a technical security cookie), analytics, external form services, blog or CMS, a paid domain or hosting, grades, documents, phone number, home address, details of my business.

## Constraints

- Deadline: 6 December 2026, 23:59 (UTC+5); work is individual.
- Hosting: InfinityFree free plan (static files via File Manager/FTP, Apache, `.htaccess`); nothing may be bought.
- Repository is public, so no secrets or private data can ever be committed.
- Required automated-check markers: `data-testid="lang-kk|ru|en"`, `data-testid="menu"`, `data-section` on the 8 sections, `<html lang>` updated on switch, UTF-8 and viewport meta.
- Built with an AI coding assistant (Claude Code); I must verify every generated line and claim.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | AI-generated text contains false or exaggerated claims about me | Medium | High | Prompt forbids invented facts; I review every text; visible placeholders instead of guesses (all resolved before release) |
| R2 | Poor Kazakh/Russian machine translation | Medium | Medium | I review all translations myself; consistent terminology |
| R3 | Oversharing personal data / photo metadata (GPS) | Medium | High | Privacy classification (doc 02); photo cropped and metadata stripped |
| R4 | InfinityFree SSL or upload problems close to the deadline | Medium | High | Deploy one day early; test the public HTTPS URL |
| R5 | Secrets (hosting password) committed to the public repo | Low | High | Credentials never stored in files; `.gitignore`; check history before tagging |
| R6 | Site breaks without JavaScript | Low | Medium | Kazakh text is written in the HTML; JS only enhances |
| R7 | Too little time for testing | Medium | Medium | Test after every commit; schedule a manual test with another person |

## Requirements summary

- **Functional:** FR-01 … FR-12 (12).
- **Non-functional:** NFR-01 responsiveness, NFR-02 usability, NFR-03 accessibility, NFR-04 privacy, NFR-05 security, NFR-06 performance, NFR-07 maintainability, NFR-08 compatibility/dependability (8).
- **User stories:** US-01 … US-09 (9), with acceptance criteria AC-01 … AC-13 in Given / When / Then form. See `requirements.csv` for the full text.

## Prioritized backlog

Priority uses MoSCoW (Must / Should / Could).

| # | Backlog item | Requirements | Priority | Iteration | Status |
|---|---|---|---|---|---|
| 1 | Project setup, Tailwind build, fonts, photo | NFR-06, NFR-07 | Must | 1 | Done |
| 2 | Semantic page skeleton with 8 sections | FR-03…FR-10 | Must | 1 | Done |
| 3 | i18n dictionary and kk/ru/en switcher | FR-01, FR-02, US-01 | Must | 1 | Done |
| 4 | Content for all sections in 3 languages | FR-03…FR-10, US-02, US-06, US-07 | Must | 1 | Done |
| 5 | Swiss editorial grid and typography, dark mode | NFR-01, NFR-03 | Must | 2 | Done |
| 6 | Responsive mobile menu | FR-11, US-03, US-05 | Must | 2 | Done |
| 7 | Contact form with validation (mailto) | FR-09, US-04 | Must | 2 | Done |
| 8 | Scroll animations with reduced-motion support | US-09 | Could | 2 | Done |
| 9 | Custom 404 page and `.htaccess` | FR-12, US-08 | Should | 2 | Done |
| 10 | README, AGENTS.md | NFR-07 | Must | 2 | Done |
| 11 | Deployment to InfinityFree over HTTPS | NFR-05 | Must | 3 | Done |
| 12 | Testing (≥12 tests, user test), AI code review fixes | all AC | Must | 3 | Done |

## Iterations

| Iteration | Dates | Goal | Result |
|---|---|---|---|
| 1 | 2 Dec 2026 | Structure, i18n and truthful content | Items 1–4 done; content reviewed by me |
| 2 | 2–3 Dec 2026 | Design, mobile menu, form, animations, 404, docs | Items 5–10 |
| 3 | 3 Dec 2026 | Deploy, test, AI review, fixes, release v1.0 | Items 11–12 |

## Changes during development

Changes that came from my own review of AI output (teacher supervision checkpoints are recorded separately in [`08_checkpoints.md`](08_checkpoints.md)):

| Date | Change | Reason |
|---|---|---|
| 2 Dec | Removed the planned "fake login" from scope | A cosmetic login without access control receives no credit and would be misleading |
| 2 Dec | Tailwind compiled locally with the CLI instead of the Play CDN | The CDN is not intended for production and adds a third-party request |
| 2 Dec | Replaced an unverified font file with official Inter (OFL 1.1) with Kazakh glyphs | Kazakh letters must render; every asset needs a known source and license |
| 2 Dec | `http://` link in `OFL.txt` changed to `https://` | Rule: no `http://` in the deployed site |
| 2 Dec | Kazakh "атаулар (mentions)" → "белгілеулер (mentions)" | Incorrect AI translation |
| 2 Dec | Year of study corrected from 2nd to 3rd year (graduating 2028) | Wrong fact entered during development; found when I reviewed the page |
| 2 Dec | Hackathon placeholder removed; no names or results claimed | Avoid placeholders and unverifiable claims |
