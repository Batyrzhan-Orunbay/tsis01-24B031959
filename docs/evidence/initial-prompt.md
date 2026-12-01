You are helping me build my personal website for a university Software Engineering assignment (KBTU, TSIS #01). I am responsible for every line, so keep the code simple, readable and explainable. Work inside this repository (it was created from the course template).

## 1. Context: repository map
- `src/` – the website exactly as it will be uploaded to InfinityFree `htdocs/` (ALL deployable site files go here, nothing else).
- `tailwind/` – (create it) Tailwind source/config only; NOT uploaded.
- `docs/` – my engineering documents. Do NOT write them; I write them myself.
- `ai/` – my saved AI exchanges. Do not touch.
- `README.md`, `AGENTS.md` – fill in at the end (see section 9), keep existing headings.
- `submission.json`, `submission/`, `LICENSES.md` – do not touch (I will update LICENSES.md from your list).

## 2. About me (use ONLY these facts – never invent or exaggerate anything)
- Name: Batyrzhan Orunbay, nickname "Batya"
- University: Kazakh-British Technical University (KBTU), School of Information Technology and Engineering
- Major: Information Systems. Year of study / graduation year: TODO (leave a visible TODO, I will fill it)
- Previous high school: Zhanaozen Bilim Innovation Lyceum, Zhanaozen, Mangystau region
- Short intro: Information Systems student at KBTU who builds web applications and runs a small business. (You may polish the wording, but do not add new claims.)
- Completed subjects (title + what I learned):
  - Programming Principles I & II – C++ problem solving and Python games with Pygame.
  - Algorithms and Data Structures – hash tables, graph traversal, dynamic programming, sorting algorithms.
  - Databases – PostgreSQL: joins, transactions, indexes, views, triggers; course project: airport database.
  - Object-Oriented Programming and Design – classes, inheritance, polymorphism, Singleton pattern; course project: university portal.
- Hobbies: cooking.
- Achievements & extracurricular:
  - School robotics team – competed in FIRST Tech Challenge (FTC).
  - Participated in hackathons at university (names: TODO, I will add them – do not invent results or prizes).
- Projects:
  - Wernher – social network for KBTU students: communities ("branches"), posts with hashtags, mentions and images, threaded comments, voting, follows, bookmarks, direct messages. Stack: Django 5 + Django REST Framework, Angular. Link: https://github.com/Batyrzhan-Orunbay/Wernher
  - PulseGym (GymBookingSystem) – gym booking system where members book personal training or rent halls and pay; admin panel for trainers, halls, bookings, payments, reports and audit log. Stack: FastAPI, React + Vite, PostgreSQL on Azure. My role: collaborator (contributor, not the owner – say this clearly). Link: https://github.com/Syrym275/GymBookingSystem
- Future plans: grow my small business and work as a specialist in information systems / software development. (Do not describe the business beyond "small business".)
- Contact: batyrzhan0607@gmail.com, GitHub: https://github.com/Batyrzhan-Orunbay
- Photo: `src/assets/img/me.jpg` (800×1000, already cropped and metadata-stripped; I will add it). Alt text: "Batyrzhan Orunbay standing on a street in front of a large steel bridge" (translated in each language).

If a fact is missing, leave a clearly visible `TODO` in the content file and list it in your report – never fill it with made-up text.

## 3. Languages
Kazakh (kk), Russian (ru), English (en). Default language: kk.
You draft Kazakh and Russian from my English; I will review and correct them. Translate EVERYTHING: navigation, buttons, headings, form labels and validation messages, footer, alt texts, aria-labels, `<title>` and `<meta name="description">`. Natural Kazakh in Cyrillic (correct letters ә ғ қ ң ө ұ ү һ і), consistent terminology across languages. Keep proper names (KBTU, Wernher, PulseGym, FIRST Tech Challenge) untranslated.

## 4. Tech stack and structure
- Static site: semantic HTML5 + Tailwind CSS + vanilla JavaScript. No backend, no PHP, no database.
- Tailwind is compiled locally with the Tailwind CLI (`npx @tailwindcss/cli -i tailwind/input.css -o src/css/styles.css --minify`); the compiled `src/css/styles.css` is committed so `src/` can be uploaded to InfinityFree as-is. Do NOT use the Tailwind Play CDN. Put the build command in README and AGENTS.md. Add `node_modules/` to `.gitignore`.
- Pages: one page `src/index.html` with anchor navigation to all sections, plus `src/404.html`.
- Separate content from presentation: all texts in all languages live in `src/js/i18n.js` (object keyed `kk`/`ru`/`en`); elements use `data-i18n="key"` (and `data-i18n-attr="alt:key"` etc. for attributes). App logic in `src/js/main.js`.
- Required markers (an automated browser script checks them – use exactly these):
  - Language buttons visible on every page: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`. If on mobile they are inside a hamburger menu, its button has `data-testid="menu"`, `aria-expanded` and `aria-controls`.
  - Switching language updates all text, `<title>`, meta description AND `document.documentElement.lang` (`kk`/`ru`/`en`); the active button gets `aria-pressed="true"`.
  - Remember the language in `localStorage` (inside try/catch) and support `?lang=kk|ru|en` in the URL.
  - Sections: `<section data-section="intro">`, `"education"`, `"subjects"`, `"activities"` (hobbies + achievements + extracurricular), `"projects"`, `"plans"`, `"contact"`, `"privacy"`.
  - Every page: `<!DOCTYPE html>`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, meaningful `<title>`, `<html lang="kk">` initially.
- Contact: show email (as `mailto:`) and GitHub link, plus a small form (name, email, message) with client-side validation and translated error messages (`aria-live` region, `aria-invalid` on fields). On valid submit it opens a `mailto:` with the text filled in – nothing is sent to a server or stored. State this on the page.
- Privacy section: what is published, no cookies, no tracking/analytics, the form stores nothing, the photo is published with my consent.
- No login / authentication (out of scope).

## 5. Design: minimalist Swiss / editorial
- Strict 12-column grid, generous whitespace, asymmetric layout, strong typographic hierarchy (very large name/headline, small uppercase labels).
- Numbered sections like "01 — Education", "02 — Subjects" with thin hairline rules (1px) between sections.
- Palette: off-white background, near-black text, ONE accent colour (Swiss red, e.g. #E30613 – check contrast; use it for small details, not body text). Optional dark mode via `prefers-color-scheme`.
- Typography: grotesk sans-serif. Self-host Inter (SIL OFL 1.1) as woff2 in `src/assets/fonts/` with `font-display: swap`, verify it renders all Kazakh letters; fallback `"Helvetica Neue", Arial, sans-serif`. No Google Fonts requests.
- Photo in the intro, black-and-white or slightly desaturated with CSS filter, aligned to the grid, `width`/`height` attributes set, `loading` appropriate.
- Subjects and projects as clean typographic lists/cards (title, short description, stack tags, "GitHub →" link).
- Original design – do not copy an existing template. Icons: small inline SVGs you write yourself. If you reuse anything else, list its source and license for my LICENSES.md.

## 6. Animations (minimal)
- Subtle fade/slide-up of sections on scroll (IntersectionObserver, ~300–500 ms, small offset), underline animation on link hover, smooth language switch (short opacity fade), smooth mobile menu open/close.
- All animations disabled under `prefers-reduced-motion: reduce`. Content must be visible even if JavaScript fails (do not hide content by default in CSS; add the "hidden before reveal" class with JS).

## 7. Quality requirements (these will be tested)
- Responsive, mobile-first: no horizontal scrolling at 375 px; good at 375, 768, 1440 px.
- Accessibility (WCAG 2.1 AA): contrast, visible focus styles, skip-to-content link, keyboard-usable menu and buttons, one `<h1>`, logical heading order, meaningful alt texts, landmarks (`header`, `nav`, `main`, `footer`).
- Security & dependability: only `https://` links/assets (no `http://` anywhere), external links `target="_blank" rel="noopener noreferrer"`, no inline event handlers, never `innerHTML` with user input (use `textContent`), no secrets, no trackers, no external requests except my links. If JS fails, the Kazakh text in the HTML is still readable.
- Performance: no heavy libraries, compressed images, minified CSS.
- Maintainability: Tailwind theme tokens for colours/spacing/fonts, small commented JS functions, no unused code, no lorem ipsum.

## 8. Out of scope
Login/authentication, database, PHP, cookies, external form services, analytics, invented statistics or achievements.

## 9. How to work
1. First show me a short plan: `src/` file tree, sections, i18n approach, Tailwind build. Wait for my OK.
2. Implement in small steps and make a git commit after each meaningful step with a Conventional Commit message, for example:
   `chore: set up Tailwind build and project structure` → `feat: add semantic page skeleton with all sections` → `feat: add i18n with kk/ru/en language switcher` → `feat: add content for education, subjects and projects` → `style: Swiss editorial grid and typography` → `feat: responsive mobile menu` → `feat: contact form with validation` → `feat: scroll animations with reduced-motion support` → `feat: add 404 page` → `docs: fill README and AGENTS.md`.
   Do not put everything in one commit. Do not push – I will push myself.
3. When done, self-check and report: all `data-testid`/`data-section` markers present; `<html lang>` changes on switch; no `http://` in `src/`; every image has alt; no horizontal scroll at 375 px; every i18n key exists in all three languages (list missing ones); remaining TODOs; any reused assets with licenses.
4. Fill in `README.md` (student, links, scope, how to run locally: `cd src && python3 -m http.server 8000`, how to rebuild CSS, how to deploy to InfinityFree, repository map) and `AGENTS.md` (scope, commands, conventions, acceptance criteria from this prompt).
5. Never invent facts about me. Ask if something is unclear.
