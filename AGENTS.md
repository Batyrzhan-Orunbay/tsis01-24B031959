# Agent instructions

## Scope

- Static one-page personal website of Batyrzhan Orunbay (KBTU, TSIS #01) in Kazakh (default), Russian and English, plus a translated `404.html`.
- Stack: semantic HTML5 + Tailwind CSS v4 (compiled locally) + vanilla JavaScript. No backend, PHP, database, cookies, analytics, external form services or login.
- Work only where allowed:
  - `src/` — the deployable site (uploaded to InfinityFree `htdocs/` as is); all deployable files go here and nowhere else.
  - `tailwind/` — Tailwind source; `package.json` — build tooling.
  - `README.md`, `AGENTS.md` — keep the existing headings.
- Do **not** write or rewrite `docs/` (the student writes it), do not touch `ai/`, `submission.json`, `submission/` or `LICENSES.md`.
- Never invent facts about the student. Missing facts get a visible `TODO` and are reported, never filled with made-up text.
- Do not push; the student pushes.

## Commands

```bash
# Run locally
cd src && python3 -m http.server 8000          # http://localhost:8000

# Rebuild CSS (after changing classes in src/**/*.html or tailwind/input.css)
npm install                                     # once
npx @tailwindcss/cli -i tailwind/input.css -o src/css/styles.css --minify
npm run build:css                               # same command via package.json
npm run watch:css                               # rebuild on save

# Quick checks
grep -rn "http://" src | grep -v 'xmlns="http://www.w3.org/2000/svg"'   # must print nothing
node --check src/js/main.js && node --check src/js/i18n.js
```

In the browser console, `checkI18n()` lists i18n keys missing in any language (expected: three empty arrays).

## Conventions

- **Content vs presentation:** every visible text, `<title>`, meta description, alt text and aria-label lives in `src/js/i18n.js` (`I18N.kk / ru / en`, same keys in all three). HTML uses `data-i18n="key"` for text and `data-i18n-attr="attr:key; attr2:key2"` for attributes. The Kazakh text is also written in the HTML and must stay identical to `I18N.kk`.
- **Translations:** natural Kazakh in Cyrillic (ә ғ қ ң ө ұ ү һ і); proper names stay untranslated (KBTU, Wernher, PulseGym, FIRST Tech Challenge, Zhanaozen Bilim Innovation Lyceum). Avoid gendered Russian verb forms about the student.
- **Styling:** Tailwind utility classes plus component classes in `tailwind/input.css`, built from the theme tokens (`paper`, `ink`, `muted`, `line`, `accent`, `font-sans`, `tracking-label`). Never use the Tailwind Play CDN. Commit the compiled `src/css/styles.css` together with the change that needs it.
- **JavaScript:** one IIFE in `src/js/main.js`, small commented functions, `"use strict"`. Text goes in with `textContent` only — never `innerHTML` with any input. No inline event handlers. `localStorage` only inside `try/catch`.
- **Progressive enhancement:** content must be visible and usable without JS. Anything hidden for an effect (mobile menu, scroll reveal) is hidden only through classes that JS adds (`html.js`, `.reveal`).
- **Motion:** short transitions only; all of them off under `prefers-reduced-motion: reduce`.
- **Links and assets:** `https://` only; external links get `target="_blank" rel="noopener noreferrer"` and a translated "(opens in a new tab)" aria-label. Paths in `404.html` are root-absolute (`/css/…`, `/js/…`). The only allowed `http://` string is the SVG namespace `xmlns="http://www.w3.org/2000/svg"` in `src/favicon.svg`: it is an identifier, never requested, and must keep exactly this value.
- **Accessibility:** one `<h1>` per page, logical heading order, landmarks, visible focus, text contrast ≥ 4.5:1 (accent `#e30613` is 4.51:1 on `#f7f6f2` — use it only for small details, never body text).
- **Assets:** only self-made or openly licensed (Inter, SIL OFL 1.1). Images: compressed, metadata stripped, `width`/`height` and translated alt.
- **Commits:** small, one step each, Conventional Commits (`feat:`, `fix:`, `style:`, `docs:`, `chore:`).

## Acceptance criteria

- Every page: `<!DOCTYPE html>`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, a meaningful translated `<title>`, `<html lang="kk">` initially.
- Language buttons `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"` visible on every page. Below 1024 px the nav sits in a menu whose button has `data-testid="menu"`, `aria-expanded` and `aria-controls`.
- Switching language updates all texts, `<title>`, meta description, attributes and `document.documentElement.lang`; the active button has `aria-pressed="true"`. The choice is remembered (`localStorage`) and `?lang=kk|ru|en` works.
- Sections: `<section data-section="intro|education|subjects|activities|projects|plans|contact|privacy">`.
- Contact form: name, email, message; translated errors in an `aria-live` region and under each field, `aria-invalid` on invalid fields; a valid submit opens `mailto:`, nothing is sent or stored.
- No horizontal scrolling at 375 px; layout checked at 375, 768 and 1440 px; light and dark mode.
- WCAG 2.1 AA: contrast, keyboard use, visible focus, skip link, meaningful alt texts, landmarks.
- Every i18n key exists in `kk`, `ru` and `en`; no lorem ipsum and no invented facts.
- No `http://`, no `innerHTML` with user input, no inline event handlers, no trackers or third-party requests, no secrets.
- Total `src/` size under 500 KB; CSS minified.
- Unknown URLs show the translated `404.html` (`src/.htaccess`: `ErrorDocument 404 /404.html`).
- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
