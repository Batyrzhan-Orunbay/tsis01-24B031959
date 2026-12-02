# 04 — Testing, security and quality

Site under test: https://batya.page.gd (InfinityFree, HTTPS). Test cases with results: [`tests.csv`](tests.csv). Evidence: `docs/evidence/`.

## Requirements traceability

Every acceptance criterion from `requirements.csv` is covered by at least one test.

| AC | User story | Test(s) | Result |
|---|---|---|---|
| AC-01 | US-01 | T-01, T-02 | PASS |
| AC-02 | US-01 | T-03 | PASS |
| AC-03 | US-02 | T-04 | PASS |
| AC-04 | US-03 | T-05 | PASS |
| AC-05 | US-03 | T-06 | PASS |
| AC-06 | US-04 | T-07 | PASS |
| AC-07 | US-04 | T-08 | PASS |
| AC-08 | US-05 | T-09 | PASS |
| AC-09 | US-05 | T-10 | PASS |
| AC-10 | US-06 | T-11 | PASS |
| AC-11 | US-07 | T-12 | PASS |
| AC-12 | US-08 | T-13 | PASS |
| AC-13 | US-09 | T-14 | PASS |
| — (NFR-08) | — | T-15, T-18 | PASS |
| — (NFR-05) | — | T-16 | PASS |
| — (deployment) | — | T-17 | PASS |

## Automated checks

| Check | Tool | Result |
|---|---|---|
| Every i18n key exists in kk, ru, en; none unused; inline Kazakh equals `I18N.kk` | Node scripts run by Claude Code after each commit; `checkI18n()` in the browser console | Passed (84 keys per language) |
| JavaScript syntax | `node --check src/js/main.js` | Passed |
| No `http://`, `innerHTML` or inline event handlers in `src/` | `grep -rnE 'http://|innerHTML| on[a-z]+=' src` | Passed |
| All `target="_blank"` links have `rel="noopener noreferrer"` | grep | Passed (3 of 3) |
| Required markers (`data-testid`, `data-section`, charset, viewport, one `h1`) | grep / Node | Passed on `index.html` and `404.html` |
| Text and UI contrast | WCAG formula (Node) | Accent 4.51:1 light, 6.14:1 dark; muted text 7.10:1; body 17.46:1 |
| Layout at 375 / 768 / 1440 px | Headless Firefox screenshots (`docs/evidence/style-*.png`) | No horizontal overflow |
| Live site: language switch, 404 page, favicon, privacy text | Automated browser check by Claude (claude.ai cloud browser), 2 Dec 2026 | Passed |
| Lighthouse (Performance, Accessibility, Best Practices, SEO) | Chrome DevTools, mobile, live site | 98 / 100 / 77 / 100 (`t10-lighthouse.png`). Best Practices lowered by the host's anti-bot redirect (`?i=1` → `?i=2`). Failing audits: "Does not use HTTPS — 1 insecure request" (fixed by the HTTP→HTTPS redirect, review R-03) and "Issues were logged in the Issues panel" (from the host's anti-bot page). CSP, HSTS, COOP, XFO and Trusted Types are unscored advice |
| DNS resolves | `dig batya.page.gd` (Claude Code) | Passed: 185.27.134.175 |
| HTTPS certificate valid | `openssl s_client`, `curl -v` (Claude Code) | Passed: *.page.gd, ZeroSSL, valid 19 Nov 2026 – 17 Feb 2027, verify ok |
| Non-browser clients | `curl` (Claude Code) | Host returns an empty reply or InfinityFree's JavaScript anti-bot page (sets `__test` cookie); real browsers pass it. Not bypassed. |

## Manual tests

18 tests (T-01 … T-18) were run on the deployed site. Each row in `tests.csv` says who ran it:

- **11 tests run by an AI agent** (Claude in a cloud Chrome browser at 1440 px and 600 px, 2 Dec 2026): T-01, T-02, T-03, T-04, T-06, T-07, T-09, T-11, T-13, T-16 (partly), T-17. I reviewed every screenshot.
- **Tests run by me** in my own browsers and on my phone: T-05 (375 px), T-08 (mail app), T-10 (Lighthouse), T-12 (Network tab), T-14 (reduced motion), T-15 (Safari, Firefox, phone), T-16 (padlock), T-18 (JavaScript disabled), all on 2 Dec 2026.

## User test with another person

| Field | Value |
|---|---|
| Tester | Nursultan (first name only, with his consent) — had not seen the site before |
| Date, device, browser | 2 Dec 2026, iPhone 17, Safari, on the live site https://batya.page.gd |
| Method | Tester used his own phone; I read the tasks one by one, asked him to think aloud and did not help; I wrote notes after each task |

| # | Task | Result | Observation |
|---|---|---|---|
| 1 | "Switch the site to the language most comfortable for you" | Completed without help | Found the switcher immediately and chose RU |
| 2 | "Find which university and major I study and when I graduate" | Completed without help | Found the graduation year in about 1 second |
| 3 | "Open the menu, go to my projects and open one on GitHub" | Completed without help | Menu and GitHub link worked |
| 4 | "Try to send me a message with a wrong email, e.g. `abc`" | Completed without help | Understood the error message |
| 5 | "Find what data this site stores about you" | Completed without help | Found the privacy section |

**Summary:** 5 of 5 tasks completed without help. Tester's feedback: "everything is convenient and clear".

**Suggestion:** "add a little more animation".

**Decision:** not implemented for v1.0. The site already has subtle scroll and hover animations; the minimal Swiss style and accessibility (animations are switched off for `prefers-reduced-motion`) were deliberate choices, and adding effects close to the deadline would risk new defects. Recorded as a possible next improvement (e.g. a slightly stronger intro animation that still respects reduced motion).

**Defects found:** none.

## Defects found and corrected

| ID | Defect | Found by | Fix | Commit |
|---|---|---|---|---|
| D-01 | `OFL.txt` contained an `http://` URL (breaks the HTTPS-only rule) | Claude Code self-check | URL changed to `https://` | `f89327f` |
| D-02 | Kazakh typo "келісімніммен" and an unused i18n key | Claude Code self-check | Fixed / removed before commit | `db76650` |
| D-03 | Kazakh "атаулар (mentions)" — wrong meaning | My translation review | "белгілеулер (mentions)" | `5446039` |
| D-04 | Wrong year of study (2nd year), later wrong graduation year (2027) | My content review | 3rd year, graduating 2028 | `bac06f6`, `e7fd4d5` |
| D-05 | Desktop nav underlines clipped by the mobile-menu `overflow: hidden` | Claude Code screenshot at 1440 px | Clipping limited to < 1024 px | `97b0171` |
| D-06 | `/favicon.ico` returned 404 on the live site (missing file, console error) | My check of the deployed site | Added `favicon.ico` | `9ed562a`, `d8f6075` |
| D-07 | Privacy text said "no cookies", but the host may set a security cookie | My check of the deployed site | Wording corrected in kk/ru/en and docs | `a2cb181`, `e6fc549` |
| D-08 | Mismatches between design docs and code (CSS size, breakpoints, setLanguage steps, button label) | Agent review of docs vs code | Docs corrected | `1a7ec89`, `30b78f0` |

## Security and dependability review

| Area | Status |
|---|---|
| HTTPS | Site served only over HTTPS with InfinityFree's certificate; all links and assets use `https://` or relative paths (T-16). |
| Input validation | Contact form validates name (≥2 chars), email pattern and message (≥10 chars) in the browser; values are put into a `mailto:` link with `encodeURIComponent`; nothing is sent to or stored on a server. No other user input exists. |
| Output safety | All texts are written with `textContent`; no `innerHTML`, `eval` or inline handlers (XSS surface minimal). |
| Secrets | No passwords, tokens or keys in the repository or its history; hosting credentials are kept only in my password manager. Checked with `git log -p | grep -iE "password|token|secret|api[_-]?key"`. |
| Authentication | Not implemented (out of scope); no restricted content exists, so no access control is needed. |
| Third parties | No CDNs, analytics or trackers; fonts self-hosted. The host may set a technical security cookie (stated in the privacy section). |
| Graceful failure | Without JavaScript the Kazakh content and navigation still work (T-18); `localStorage` errors are caught; unknown URLs show a translated 404 page (T-13); missing translations fall back to Kazakh. |
| Backup | Source in the public GitHub repository; release tagged `v1.0`; local copy on my laptop. The site can be restored by uploading `src/` again. |
