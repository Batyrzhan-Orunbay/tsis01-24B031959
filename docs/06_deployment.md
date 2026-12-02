# 06 — Deployment, launch evidence and limitations

## Release

| Item | Value |
|---|---|
| Public URL | https://batya.page.gd |
| Hosting | InfinityFree free plan, free subdomain on `page.gd` (nothing was bought) |
| Repository | https://github.com/Batyrzhan-Orunbay/tsis01-24B031959 |
| Release tag | `v1.0` |
| Final commit | The commit tagged `v1.0`; its full 40-character SHA (`git rev-parse v1.0`) is given in the submission form, because a file cannot contain the SHA of the commit it is part of |
| First launch | 2 December 2026 |
| Last upload of the release | 2 December 2026 (review fixes: `index.html`, `.htaccess`, `js/main.js`, `js/i18n.js`) |
| HTTPS certificate | `*.page.gd`, issued by ZeroSSL ECC DV SSL CA 2, valid 19 Nov 2026 – 17 Feb 2027 (managed by the host) |

## How the release was deployed

1. Created an InfinityFree account and a free subdomain `batya.page.gd` in the control panel.
2. Built the CSS locally: `npm run build:css` (Tailwind CLI → `src/css/styles.css`).
3. Removed macOS files: `find src -name .DS_Store -delete`.
4. Zipped the **contents** of `src/` (including the hidden `.htaccess`): `cd src && zip -r ~/Downloads/site.zip . -x "*.DS_Store"`.
5. In the InfinityFree Online File Manager opened `htdocs/` and used **Upload & Unzip**; removed the host's placeholder files.
6. Later updates were uploaded file by file with **Upload** (overwrite), using the "files to re-upload" list from each commit.
7. Checked the hidden `.htaccess` is present in `htdocs/` (File Manager shows it with a gear icon).

The first upload put the folder `src/` itself into `htdocs/`, so the site was only at `/src/`. I deleted it and uploaded the contents of `src/` instead (step 4–5).

## Post-deployment checks on the public URL

| Check | Result | Evidence |
|---|---|---|
| Site opens over HTTPS, padlock shown | PASS | `docs/evidence/t16-https.png` |
| All files load with status 200, all from `batya.page.gd` (8 requests, 356 KB) | PASS | `docs/evidence/t12-network.png` |
| Kazakh, Russian and English: all texts, title and `<html lang>` switch; Kazakh letters render | PASS | `t01.png`, `t02.png`, `t15-iphone-safari.png` |
| Navigation and mobile menu (375 px and 600 px) | PASS | `t04.png`, `t05-375px.png`, `t06-menu-open.png` |
| Contact form: validation errors, mail app opens, too-long message blocked | PASS | `t07.png`, `t08-form-mailto.png`, `r04-too-long-live.png` |
| Unknown URL `/foo/bar` shows the translated custom 404 page | PASS | `t13.png`, `t15-firefox-404.png` |
| `/favicon.ico` returns 200 | PASS | `t12-network.png` |
| `http://` redirects to `https://` (`.htaccess`, review finding R-03) | PASS — `http://batya.page.gd/foo/bar` ended on `https://` with the 404 page, no redirect loop (browser check); the 301 status line itself was not captured | `docs/05_ai_review.md` |
| Lighthouse (mobile): Performance 98, Accessibility 100, Best Practices 77, SEO 100 | PASS (see limitations) | `t10-lighthouse.png` |
| Firefox, Chrome, Safari (iPhone) | PASS | `t15-*.png` |

All test cases and results: `docs/tests.csv` and `docs/04_testing.md`.

## Screenshots of the launched site

- Desktop: `docs/evidence/t01.png` (RU), `t02.png` (EN), `t04.png` (projects)
- Mobile: `docs/evidence/t05-375px.png`, `t15-iphone-safari.png`
- 404 page: `docs/evidence/t13.png`
- HTTPS: `docs/evidence/t16-https.png`

## Hosting limitations

- **Anti-bot JavaScript challenge.** InfinityFree answers the first request of a new visitor with a small page that runs `/aes.js`, sets a `__test` cookie and reloads with `?i=1`. Real browsers (also automated ones such as Playwright) pass it automatically, but non-browser clients like `curl` or simple link checkers only see this page or an empty reply. This is why the privacy section says the host may set a technical security cookie.
- **First visit without JavaScript.** Because of the challenge, a first-time visitor with JavaScript disabled sees the host's "requires JavaScript" message instead of my page. My own page is fully readable without JavaScript once the cookie exists (T-18).
- **Lighthouse Best Practices 77.** Lowered by the host's redirect (`?i=1` → `?i=2`) and the issues it logs; Lighthouse warns that the test URL was redirected. These come from the hosting layer, not from the site's code.
- **No custom HTTP headers.** On the free plan I did not rely on headers such as Content-Security-Policy or HSTS (review finding R-12 rejected; next improvement).
- **No server-side email.** The contact form uses `mailto:` and depends on the visitor's mail app (design decision D3).
- **File Manager.** Hidden files (`.htaccess`) are easy to miss; files outside `htdocs/` belong to the host and must not be changed.
- **Free-plan limits.** Shared server, daily hit limits and no uptime guarantee; the site may be slower or temporarily unavailable at peak times.

## Backup and rollback

The full source is in the public GitHub repository, tagged `v1.0`, with a local copy on my laptop. To restore or roll back, check out the tag, run `npm run build:css` if needed, and upload the contents of `src/` to `htdocs/` again.
