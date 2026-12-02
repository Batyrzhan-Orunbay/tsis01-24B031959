# 05 — AI workflow and agentic code review

## Context engineering

Every prompt to the coding agent included the context it needed instead of a vague request: the requirements and acceptance criteria (initial prompt, `docs/requirements.csv`), a repository map (which folders may be changed), constraints (static site, InfinityFree, HTTPS only, no invented facts, required `data-testid`/`data-section` markers), the relevant files to read, and a stop-after-each-commit workflow so I could test every step. The same rules are written in `AGENTS.md` so a new session starts with the same context.

AI exchanges are recorded in `ai/exchange-01.md` … `ai/exchange-07.md` (planning, implementation, testing, debugging, refactoring, review, code review).

## Agentic code review

- **Agent:** Claude Code, model Claude Opus 5.5 (see `ai/exchange-07.md` for the exact prompt and full response).
- **Scope:** `src/index.html`, `src/404.html`, `src/js/main.js`, `src/js/i18n.js`, `tailwind/input.css`, `src/.htaccess` against `docs/requirements.csv`, security, accessibility (WCAG 2.1 AA) and maintainability. The agent was told not to change files during the review.
- **Result:** 12 findings, none high severity. I checked each finding against the code and the live site before deciding.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | If `i18n.js` fails to load, `html.js` is already set, so the mobile nav collapses without a working menu button (medium) | accepted | Real progressive-enhancement gap: breaks FR-11/NFR-08 on mobile. Verified by reading the start-up order in `main.js` | `f3d264a`, `src/js/main.js`; Node check: without `I18N` the `js` class is not added |
| R-02 | Contact GitHub link: aria-label does not contain the visible text (WCAG 2.5.3 Label in Name, level A) (medium) | accepted | Confirmed in `index.html`/`i18n.js`: label "GitHub профилі…" vs visible "github.com/Batyrzhan-Orunbay" | `31124c7`, `src/js/i18n.js`, `src/index.html` |
| R-03 | No HTTP → HTTPS redirect in `.htaccess` (medium) | accepted | Matches Lighthouse "Does not use HTTPS — 1 insecure request" (T-10); NFR-05 requires HTTPS only | `0f70947`, `src/.htaccess`; re-test T-16 / Lighthouse after upload |
| R-04 | Long Cyrillic messages create mailto URLs of 9 000+ characters that some mail apps ignore; suggested lowering `maxlength` to 500 (medium) | corrected | The problem is real (measured: 1 500 Cyrillic letters → 9 239-character link), but cutting the limit to 500 would also cut normal Latin-text messages. I kept `maxlength` and instead check the length of the built mailto link: above 1 800 characters a translated `form.error.tooLong` error is shown and the mail app is not opened | `e7f0740`, `src/js/main.js`, `src/js/i18n.js`; test: paste a long Russian text → error, no mail app |
| R-05 | `novalidate` in HTML disables native validation when JavaScript is off (low) | accepted | Better graceful failure; JS now sets `form.noValidate = true` itself | `9ed3ba0`, `src/index.html`, `src/js/main.js`; test with JS off |
| R-06 | Same error text on a second submit is not re-announced by screen readers (low) | accepted | Small change, improves AC-06 for screen-reader users | `c249624`, `src/js/main.js` |
| R-07 | Required fields are not indicated visibly (WCAG 3.3.2) (low) | accepted | Added "All fields are required" in kk/ru/en to the form note | `f21e7df`, `src/js/i18n.js`, `src/index.html` |
| R-08 | Safari/VoiceOver drops list semantics from unstyled lists (low) | accepted | Added `role="list"` to 6 lists; the bulleted privacy list did not need it | `4d77dc0`, `src/index.html` |
| R-09 | Returning RU/EN visitors briefly see Kazakh before the switch; suggested an extra early script in `<head>` (low) | rejected | This is the accepted trade-off of design decision D2 (Kazakh text in the HTML so the page is readable without JavaScript). An extra blocking script adds complexity for a flash of a fraction of a second; on my tests (T-03) it was not noticeable | `docs/03_design.md` D2; T-03 |
| R-10 | `main.js` header comment out of date (low) | accepted | Maintainability (NFR-07) | `20907e2`, `src/js/main.js` |
| R-11 | `src/.DS_Store` could be uploaded to the public server (low) | accepted | Deleted locally (git already ignored it); README deploy step now removes it before upload. My upload zip had excluded it | `9f6392d`, `README.md` |
| R-12 | Add a Content-Security-Policy meta tag and `Options -Indexes` (low) | rejected | Lighthouse lists CSP only as unscored advice. A `<meta>` CSP cannot set `frame-ancestors`, the free InfinityFree plan may ignore or reject custom headers, and the host injects its own challenge script, so a strict policy risks breaking the live site three days before the deadline. Recorded as the next improvement | Lighthouse Best Practices (T-10); `docs/07_reflection.md` (next improvement) |

**Summary:** 9 accepted, 1 corrected, 2 rejected.

## What I verified myself

- Read each finding in the referenced lines before deciding; for R-04 I measured the mailto length with the agent's Node check.
- After the fixes: syntax checks pass, i18n keys are identical in all three languages (85 each), the inline Kazakh still matches `I18N.kk`, there is no `http://` in `src/`, and `src/` is 332 KB.
- Browser re-tests on https://batya.page.gd after uploading the fixed files (2 Dec 2026, Claude in a cloud Chrome browser, reviewed by me):
  - R-04: a long Russian message shows "Сообщение слишком длинное для почтового приложения…" under the field, status "Исправьте отмеченные поля.", and the mail app is not opened (`docs/evidence/r04-too-long-live.png`).
  - R-02 / R-07: the GitHub link is announced as "github.com/Batyrzhan-Orunbay — профиль на GitHub…", and the form note starts with "Все поля обязательны." in RU.
  - R-03: http://batya.page.gd/foo/bar ended on https://batya.page.gd/foo/bar with the custom 404 page; no redirect loop. TODO: my own check in Firefox/Chrome Network (first row 301) and Lighthouse re-run.
