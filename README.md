# TSIS #01 personal website

## Student

- **Name:** Batyrzhan Orunbay ("Batya")
- **Student ID:** 24B031959
- **Group:** Thursday 14:00–17:00
- **University:** Kazakh-British Technical University (KBTU), School of Information Technology and Engineering — Information Systems, 3rd year

## Links

- **Live site:** https://batya.page.gd (InfinityFree free subdomain, HTTPS)
- **Repository:** https://github.com/Batyrzhan-Orunbay/tsis01-24B031959
- **Release:** `v1.0` (the full commit SHA is given in the submission form)
- **Submission files:** `submission/` (report, source links, AI evidence, demo, presentation)

## Scope

A static, one-page personal website in **Kazakh (default), Russian and English**.

- **Sections** (`index.html`): intro with photo, education, completed subjects, hobbies & achievements, projects, future plans, contact, privacy. Plus a translated `404.html`.
- **Languages:** KK / RU / EN buttons in the header of every page; the choice is saved in `localStorage` and can be set with `?lang=kk|ru|en`. All texts live in `src/js/i18n.js`; the Kazakh text is also in the HTML, so the page is readable without JavaScript.
- **Contact:** email and GitHub links, and a form with client-side validation that opens the visitor's own mail app (`mailto:`). Nothing is sent to a server or stored.
- **Design:** Swiss / editorial style — 12-column grid, Inter font (self-hosted), one red accent, light and dark mode, subtle animations that are switched off under `prefers-reduced-motion`.
- **Quality:** responsive from 375 px, WCAG 2.1 AA (contrast, keyboard, focus, skip link, landmarks), HTTPS-only links; the site itself sets no cookies (the host may set a technical security cookie); no analytics, no third-party requests.
- **Out of scope:** login/authentication, database, PHP or other server code, cookies set by the site itself (the host may set a technical security cookie), analytics, external form services.

## How to run

**Run locally** (Python 3 is enough; no build needed to view the site):

```bash
cd src && python3 -m http.server 8000
# open http://localhost:8000
```

The local server does not read `.htaccess`, so unknown URLs show Python's own error page; open `http://localhost:8000/404.html` to see the custom page.

**Rebuild the CSS** after changing classes in `src/**/*.html` or `tailwind/input.css` (Node.js required; Tailwind CSS v4 CLI):

```bash
npm install   # once
npx @tailwindcss/cli -i tailwind/input.css -o src/css/styles.css --minify
# same as: npm run build:css   (npm run watch:css rebuilds on every save)
```

The compiled `src/css/styles.css` is committed, so `src/` can be uploaded as it is.

**Deploy to InfinityFree:**

1. Create a free hosting account with a free subdomain and install the free SSL certificate for it (client area → SSL certificates), so the site works over `https://`.
2. Open the File Manager (or connect with an FTP client) and go to `htdocs/`. Delete InfinityFree's default placeholder page if there is one.
3. Upload the **contents** of `src/` (not the folder itself) into `htdocs/`: `index.html`, `404.html`, `.htaccess`, `favicon.ico`, `css/`, `js/`, `assets/`. Check that the hidden file `.htaccess` was uploaded. Before uploading, remove macOS `.DS_Store` files so they are not published: `find src -name .DS_Store -delete`.
4. Open the site over `https://`, switch KK / RU / EN, and open a non-existent URL (e.g. `/foo/bar`) to check the 404 page.

Hosting credentials are never stored in this repository.

## Repository map

| Path | Contents | Deployed? |
|---|---|---|
| `src/` | The website exactly as uploaded to InfinityFree `htdocs/`: `index.html`, `404.html`, `.htaccess`, `favicon.ico`, `css/styles.css` (compiled), `js/i18n.js` (all texts), `js/main.js` (behaviour), `assets/fonts/` (Inter + `OFL.txt`), `assets/img/me.jpg` | Yes |
| `tailwind/input.css` | Tailwind source: design tokens, `@font-face`, component classes, motion rules | No |
| `package.json`, `package-lock.json` | Build tooling (Tailwind CLI only); `node_modules/` is git-ignored | No |
| `docs/` | Engineering documents: requirements, content & privacy, design, testing, AI review, deployment, reflection, checkpoints, diagrams, evidence | No |
| `ai/` | Saved AI exchanges `exchange-01.md` … `exchange-07.md` | No |
| `submission.json`, `submission/` | Course submission data and the five submission files | No |
| `LICENSES.md`, `licenses/` | Sources and licenses of reused assets | No |
| `AGENTS.md` | Instructions for AI coding agents working in this repository | No |

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
