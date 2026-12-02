---
id: 2
date: 2026-12-02
tool: Claude Code (VS Code / Claude app)
model: Claude Opus 5.5 (shown in the commit trailer "Co-Authored-By: Claude Opus 5.5")
stage: implementation
---
## Prompt summary
Started a new Claude Code session after renaming the repo folder, gave it context (repo map, approved decisions) and asked it to continue with the i18n language switcher step.

## Exact prompt
```text
Context: TSIS #01 personal website. Repo: ~/Downloads/tsis/tsis01-24B031959
(renamed from tsis01-23B031959; student ID 24B031959). Origin is set; I push myself.
My original prompt is in docs/evidence/initial-prompt.md — read it first.
Last commit: 9d7715c feat: add semantic page skeleton. There may be uncommitted work in src/js/ —
check git status and review it before continuing.
Plan already approved with these answers:
1) copy photo to src/assets/img/me.jpg (I will put it there) and strip metadata with sips;
2) replace Inter-Regular.woff2 with official rsms/inter (OFL 1.1), Regular + Bold, subset Latin +
   Cyrillic incl. Kazakh, verify with fonttools in a temp venv outside the repo, add OFL.txt;
3) KK RU EN always visible in header, only nav links in the hamburger.
Also: src/.htaccess with "ErrorDocument 404 /404.html"; check red accent contrast >= 4.5:1.
Continue with the next step. After each commit STOP, tell me what to test, wait for "OK, next".
Never run git push. Do not commit docs/evidence/initial-prompt.md yourself — I will.
```

## Complete response
Copied from the Claude Code session (tool calls with their input/output and the final message).

```text
I'll start by reading your original prompt and reviewing the current state.

Bash Read initial prompt and check repo state
IN
cat docs/evidence/initial-prompt.md && echo ---- && git status && git diff --stat && ls -R src | head -80

OUT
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
----
On branch main
Your branch is up to date with 'origin/main'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   src/index.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	docs/evidence/initial-prompt.md
	src/js/

no changes added to commit (use "git add" and/or "git commit -a")
 src/index.html | 45 ++++++++++++++++++++++++++-------------------
 1 file changed, 26 insertions(+), 19 deletions(-)
assets
css
index.html
js

src/assets:
fonts
img

src/assets/fonts:
Inter-Bold.woff2
Inter-Regular.woff2
OFL.txt

src/assets/img:
me.jpg

src/css:
styles.css

src/js:
i18n.js
main.js
The next planned step is feat: add i18n with kk/ru/en language switcher, and the uncommitted work looks like it belongs to it. Reviewing it now.

Bash Show tracked files, index diff, and JS
IN
git ls-files src tailwind && cat .gitignore && echo ---- && git diff src/index.html && echo ---- && cat src/js/main.js && echo ---- && wc -l src/js/i18n.js

OUT
src/assets/fonts/Inter-Bold.woff2
src/assets/fonts/Inter-Regular.woff2
src/assets/fonts/OFL.txt
src/assets/img/me.jpg
src/css/styles.css
src/index.html
tailwind/input.css
node_modules/
.DS_Store
----
diff --git a/src/index.html b/src/index.html
index ad560e0..cb7230c 100644
--- a/src/index.html
+++ b/src/index.html
@@ -3,26 +3,33 @@
 <head>
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
-  <title>Batyrzhan Orunbay — KBTU, Ақпараттық жүйелер студенті</title>
-  <meta name="description" content="Batyrzhan Orunbay (Batya) жеке сайты: KBTU-дағы білімі, аяқталған пәндер, жобалар және байланыс.">
+  <title data-i18n="meta.title">Batyrzhan Orunbay — KBTU, Ақпараттық жүйелер студенті</title>
+  <meta name="description" data-i18n-attr="content:meta.description" content="Batyrzhan Orunbay (Batya) жеке сайты: KBTU-дағы білімі, аяқталған пәндер, жобалар және байланыс.">
   <link rel="stylesheet" href="css/styles.css">
+  <script src="js/i18n.js" defer></script>
+  <script src="js/main.js" defer></script>
 </head>
 <body>
-  <a href="#main">Негізгі мазмұнға өту</a>
+  <a href="#main" data-i18n="skip">Негізгі мазмұнға өту</a>
 
   <header>
-    <a href="#top">Batya</a>
-    <nav aria-label="Негізгі мәзір">
+    <a href="#top" data-i18n-attr="aria-label:brand.label" aria-label="Batya — беттің басына">Batya</a>
+    <nav aria-label="Негізгі мәзір" data-i18n-attr="aria-label:nav.label">
       <ul>
-        <li><a href="#education">Білімі</a></li>
-        <li><a href="#subjects">Пәндер</a></li>
-        <li><a href="#activities">Хобби</a></li>
-        <li><a href="#projects">Жобалар</a></li>
-        <li><a href="#plans">Жоспарлар</a></li>
-        <li><a href="#contact">Байланыс</a></li>
-        <li><a href="#privacy">Құпиялылық</a></li>
+        <li><a href="#education" data-i18n="nav.education">Білімі</a></li>
+        <li><a href="#subjects" data-i18n="nav.subjects">Пәндер</a></li>
+        <li><a href="#activities" data-i18n="nav.activities">Хобби</a></li>
+        <li><a href="#projects" data-i18n="nav.projects">Жобалар</a></li>
+        <li><a href="#plans" data-i18n="nav.plans">Жоспарлар</a></li>
+        <li><a href="#contact" data-i18n="nav.contact">Байланыс</a></li>
+        <li><a href="#privacy" data-i18n="nav.privacy">Құпиялылық</a></li>
       </ul>
     </nav>
+    <div role="group" aria-label="Сайт тілі" data-i18n-attr="aria-label:lang.label">
+      <button type="button" data-lang="kk" data-testid="lang-kk" aria-pressed="true">KK<span lang="kk"> — Қазақша</span></button>
+      <button type="button" data-lang="ru" data-testid="lang-ru" aria-pressed="false">RU<span lang="ru"> — Русский</span></button>
+      <button type="button" data-lang="en" data-testid="lang-en" aria-pressed="false">EN<span lang="en"> — English</span></button>
+    </div>
   </header>
 
   <main id="main" tabindex="-1">
@@ -31,31 +38,31 @@
     </section>
 
     <section id="education" data-section="education" aria-labelledby="education-title">
-      <h2 id="education-title">01 — Білімі</h2>
+      <h2 id="education-title"><span>01</span> — <span data-i18n="education.title">Білімі</span></h2>
     </section>
 
     <section id="subjects" data-section="subjects" aria-labelledby="subjects-title">
-      <h2 id="subjects-title">02 — Аяқталған пәндер</h2>
+      <h2 id="subjects-title"><span>02</span> — <span data-i18n="subjects.title">Аяқталған пәндер</span></h2>
     </section>
 
     <section id="activities" data-section="activities" aria-labelledby="activities-title">
-      <h2 id="activities-title">03 — Хобби және жетістіктер</h2>
+      <h2 id="activities-title"><span>03</span> — <span data-i18n="activities.title">Хобби және жетістіктер</span></h2>
     </section>
 
     <section id="projects" data-section="projects" aria-labelledby="projects-title">
-      <h2 id="projects-title">04 — Жобалар</h2>
+      <h2 id="projects-title"><span>04</span> — <span data-i18n="projects.title">Жобалар</span></h2>
     </section>
 
     <section id="plans" data-section="plans" aria-labelledby="plans-title">
-      <h2 id="plans-title">05 — Болашақ жоспарлар</h2>
+      <h2 id="plans-title"><span>05</span> — <span data-i18n="plans.title">Болашақ жоспарлар</span></h2>
     </section>
 
     <section id="contact" data-section="contact" aria-labelledby="contact-title">
-      <h2 id="contact-title">06 — Байланыс</h2>
+      <h2 id="contact-title"><span>06</span> — <span data-i18n="contact.title">Байланыс</span></h2>
     </section>
 
     <section id="privacy" data-section="privacy" aria-labelledby="privacy-title">
-      <h2 id="privacy-title">07 — Құпиялылық</h2>
+      <h2 id="privacy-title"><span>07</span> — <span data-i18n="privacy.title">Құпиялылық</span></h2>
     </section>
   </main>
 
----
/*
 * Site behaviour: language switching.
 * Texts come from I18N (js/i18n.js, loaded before this file).
 */
(function () {
  "use strict";

  const LANGS = ["kk", "ru", "en"];
  const DEFAULT_LANG = "kk";
  const STORAGE_KEY = "site-lang";

  let currentLang = DEFAULT_LANG;

  /* ---------- Language ---------- */

  /** Returns the text for a key, falling back to Kazakh if a translation is missing. */
  function t(key, lang = currentLang) {
    const dict = I18N[lang] || {};
    if (key in dict) return dict[key];
    return I18N[DEFAULT_LANG][key] ?? key;
  }

  /** localStorage can throw (private mode, disabled storage), so it is wrapped in try/catch. */
  function readSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Storage unavailable: the choice simply is not remembered. */
    }
  }

  /** Priority: ?lang= in the URL, then the saved choice, then Kazakh. */
  function getInitialLang() {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const saved = readSavedLang();
    if (LANGS.includes(saved)) return saved;
    return DEFAULT_LANG;
  }

  /** Writes every translated text and attribute into the page. Uses textContent only. */
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });

    // Format: data-i18n-attr="alt:photo.alt; aria-label:nav.label"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        const [attr, key] = pair.split(":").map(function (part) { return part.trim(); });
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });

    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    });
  }

  /** Keeps ?lang= in the address bar in sync, so a shared link opens in the same language. */
  function updateUrl(lang) {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("lang")) return;
    url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
  }

  function setLanguage(lang) {
    if (!LANGS.includes(lang) || lang === currentLang) return;
    applyLanguage(lang);
    saveLang(lang);
    updateUrl(lang);
  }

  function initLanguageSwitcher() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        setLanguage(button.dataset.lang);
      });
    });
    applyLanguage(getInitialLang());
  }

  /**
   * Developer check, run in the browser console: checkI18n()
   * Lists keys (used in the page or defined in any language) that are missing in a language.
   */
  function checkI18n() {
    const used = new Set(LANGS.flatMap(function (lang) { return Object.keys(I18N[lang]); }));
    document.querySelectorAll("[data-i18n]").forEach(function (el) { used.add(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        const key = (pair.split(":")[1] || "").trim();
        if (key) used.add(key);
      });
    });
    const missing = {};
    LANGS.forEach(function (lang) {
      missing[lang] = [...used].filter(function (key) { return !(key in I18N[lang]); });
    });
    return missing;
  }

  window.checkI18n = checkI18n;

  /* ---------- Start ---------- */
  initLanguageSwitcher();
})();
----
      82 src/js/i18n.js
Read index.html
Read i18n.js
The i18n work checks out, but the nav label reads "Хобби" in kk/ru and "Activities" in en, so I'm flagging that before I commit. Next I'll check the font and photo commits from the earlier step.
Bash Check asset commits, photo metadata, fonts, http links
IN
git log --oneline --stat -- src/assets | head -20; sips -g pixelWidth -g pixelHeight src/assets/img/me.jpg; mdls -name kMDItemGPSStatus -name kMDItemAcquisitionMake src/assets/img/me.jpg 2>/dev/null; ls -la src/assets/fonts; head -3 src/assets/fonts/OFL.txt; grep -rn "http://" src || echo "no http:// in src"

OUT
94e9a3d chore: set up Tailwind build and project structure
 src/assets/fonts/Inter-Bold.woff2    | Bin 0 -> 35580 bytes
 src/assets/fonts/Inter-Regular.woff2 | Bin 0 -> 34944 bytes
 src/assets/fonts/OFL.txt             |  92 +++++++++++++++++++++++++++++++++++
 src/assets/img/me.jpg                | Bin 0 -> 165398 bytes
 4 files changed, 92 insertions(+)
/Users/batya/Downloads/tsis/tsis01-24B031959/src/assets/img/me.jpg
  pixelWidth: 800
  pixelHeight: 1000
kMDItemAcquisitionMake = (null)
kMDItemGPSStatus       = (null)
total 160
drwxr-xr-x@ 5 batya  staff    160 Dec  2 04:34 .
drwxr-xr-x@ 4 batya  staff    128 Dec  2 04:28 ..
-rw-r--r--@ 1 batya  staff  35580 Dec  2 04:34 Inter-Bold.woff2
-rw-r--r--@ 1 batya  staff  34944 Dec  2 04:34 Inter-Regular.woff2
-rw-r--r--@ 1 batya  staff   4380 Dec  2 04:34 OFL.txt
Copyright (c) 2016 The Inter Project Authors (https://github.com/rsms/inter)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
src/assets/fonts/OFL.txt:5:http://scripts.sil.org/OFL
The asset checks pass, but OFL.txt line 5 has an http:// link that breaks the no-http rule in src/, so I'm leaving that file out of this commit. Next I'll fix the nav inconsistency and commit.
Edit i18n.js
Modified
Bash Verify i18n keys, syntax-check JS, commit step
IN
node -e '
const fs=require("fs");eval(fs.readFileSync("src/js/i18n.js","utf8").replace("const I18N","global.I18N"));
const html=fs.readFileSync("src/index.html","utf8");
const keys=new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map(m=>m[1]));
for(const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) m[1].split(";").forEach(p=>keys.add(p.split(":")[1].trim()));
Object.values(I18N).forEach(d=>Object.keys(d).forEach(k=>keys.add(k)));
for(const l of ["kk","ru","en"]){const miss=[...keys].filter(k=>!(k in I18N[l]));console.log(l,miss.length?miss:"ok")}
' && node --check src/js/main.js && git add src/index.html src/js/i18n.js src/js/main.js && git commit -q -m "feat: add i18n with kk/ru/en language switcher

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" && git log --oneline -1 && git status --short

OUT
kk ok
ru ok
en ok
cbafb37 feat: add i18n with kk/ru/en language switcher
?? docs/evidence/initial-prompt.md
I committed the language switcher as cbafb37 feat: add i18n with kk/ru/en language switcher. It isn't pushed, and docs/evidence/initial-prompt.md is still uncommitted for you.

What I reviewed and changed

I reviewed the uncommitted work in src/js/ and src/index.html before committing it.
One fix: the English nav label said "Activities" while kk/ru said "Хобби", so I changed it to "Hobbies" in i18n.js:67.
A script confirmed that every i18n key exists in kk, ru and en, and main.js has no syntax errors. I haven't tested it in a browser.
Something for you to decide: src/assets/fonts/OFL.txt (from commit 94e9a3d) contains http://scripts.sil.org/OFL, which breaks the "no http:// in src/" rule. I suggest changing just that URL to https://scripts.sil.org/OFL in a small separate commit. It isn't part of the license's terms, so the license stays the same. Tell me if you'd rather leave the license text exactly as published.

What to test (cd src && python3 -m http.server 8000, then open http://localhost:8000):

Default: the page loads in Kazakh, KK has aria-pressed="true", and document.documentElement.lang is "kk".
Switching: click RU, then EN. All nav links, section headings, the skip link and the tab title should change. In DevTools, check the meta description, the nav/group aria-labels, <html lang>, and that only the active button has aria-pressed="true".
Memory: pick EN and reload. It should stay EN (localStorage key site-lang).
URL: ?lang=ru should win over the saved language. Clicking EN while on ?lang=ru should change the address bar to ?lang=en. ?lang=xx should be ignored.
Private window or storage blocked: switching should still work with no console errors.
JS disabled: the Kazakh text should still be readable.
Console: checkI18n() should return empty arrays for kk, ru and en.
The page is still unstyled: the buttons show "KK — Қазақша" in full. The "Style: Swiss editorial grid and typography" step will turn the language names into screen-reader-only text.

Next step is feat: add content for education, subjects and projects. I'll wait for "OK, next".
```

## Output used
Commit cbafb37 feat: add i18n with kk/ru/en language switcher (main.js language functions, i18n.js keys, data-i18n attributes).

## Problems found
- English nav label said "Activities" while kk/ru said "Хобби" (inconsistent terminology) — found by the AI.
- src/assets/fonts/OFL.txt contained an http:// URL, breaking the HTTPS-only rule — found by the AI.

## Changes made
Nav label changed to "Hobbies"; OFL URL changed to https:// in a separate commit (f89327f).

## Verification sources
Tested in my browser: KK/RU/EN switching, reload keeps the language, ?lang=ru, checkI18n() in the console returned empty arrays.
