# 03 — Software design

## Sitemap and wireframes

- Sitemap: [`diagrams/sitemap.mmd`](diagrams/sitemap.mmd). The site is one page, `index.html`, with 8 anchored sections, plus `404.html`.
- Low-fidelity wireframes: [`diagrams/wireframe-desktop.svg`](diagrams/wireframe-desktop.svg) (≥1024 px) and [`diagrams/wireframe-mobile.svg`](diagrams/wireframe-mobile.svg) (375 px).

```mermaid
flowchart TD
    Home["index.html"] --> Intro["#top Intro"] & Edu["#education"] & Sub["#subjects"] & Act["#activities"]
    Home --> Proj["#projects"] & Plans["#plans"] & Contact["#contact"] & Priv["#privacy"]
    E404["404.html"] -->|link home| Home
```

## UML diagrams

All diagrams are editable sources in `docs/diagrams/`:

| Diagram | File | Type |
|---|---|---|
| Use cases of the website | [`usecase.puml`](diagrams/usecase.puml) | PlantUML use-case |
| Switching the language | [`sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd) | Mermaid sequence |
| Components and deployment | [`components.mmd`](diagrams/components.mmd) | Mermaid component (flowchart) |

## Architecture and page structure

The site is **fully static**: HTML, CSS, JavaScript, a font and one image. There is no server code and no database. The repository folder `src/` is uploaded unchanged to InfinityFree `htdocs/` and served by Apache over HTTPS.

```
src/
├── index.html        one page: header, main (8 sections), footer
├── 404.html          translated error page, same header
├── .htaccess         ErrorDocument 404 /404.html
├── css/styles.css    compiled + minified Tailwind (built from tailwind/input.css)
├── js/i18n.js        I18N = { kk: {...}, ru: {...}, en: {...} } — all texts
├── js/main.js        language switcher, mobile menu, contact form, scroll reveal
└── assets/
    ├── fonts/        Inter Regular + Bold (woff2), OFL.txt
    └── img/me.jpg    800×1000, metadata removed
```

- **Content vs presentation:** texts live only in `i18n.js`; HTML refers to them with `data-i18n="key"` (element text) or `data-i18n-attr="alt:key; aria-label:key2"` (attributes). Styles come from Tailwind utility classes plus a few component classes (`.section`, `.row`, `.label`, `.tag`, `.link`, `.lang-button`) defined once in `tailwind/input.css` from design tokens (colours, font, tracking).
- **Page structure:** `header` (brand, `nav`, language buttons, menu button) → `main` with sections `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy` (each `<section data-section="…">` with an `h2`; one `h1` in the intro) → `footer`.
- **Layout:** 12-column grid. Section number and title occupy the left columns, content the right columns; on small screens everything stacks in one column.
- **Progressive enhancement:** the Kazakh text is written in the HTML, so the page is complete without JavaScript. JS adds the language switch, the collapsible menu, form validation and animations.

## Navigation

- Header nav with anchor links to each section; the brand "Batya" returns to the top. A skip link ("Skip to content") is the first focusable element.
- **≥1024 px:** links are shown inline.
- **<1024 px:** links are inside a collapsible menu. The menu button has `data-testid="menu"`, `aria-expanded` and `aria-controls`; Escape or clicking a link closes it. Without JS the button is hidden and the links are shown as a list.
- The KK / RU / EN buttons are always visible in the header on every page, including mobile and the 404 page.
- Smooth scrolling is used only when the visitor has not asked for reduced motion.

## Language-switching mechanism

See the sequence diagram. On load, the language is chosen in this order: `?lang=` in the URL → saved choice in `localStorage` (`site-lang`) → Kazakh. `setLanguage(lang)`:

1. checks that `lang` is one of `kk`, `ru`, `en`;
2. sets `document.documentElement.lang`;
3. writes every `[data-i18n]` text with `textContent` (never `innerHTML`) and every `[data-i18n-attr]` attribute, including `<title>` and the meta description;
4. sets `aria-pressed="true"` on the active button;
5. saves the choice in `localStorage` inside `try/catch` and updates `?lang=` in the address bar if it was present.

A missing translation falls back to Kazakh. A developer check `checkI18n()` in the console lists keys missing in any language.

## Storage

- No database, no cookies, no server-side storage.
- `localStorage` key `site-lang` stores only the chosen language; failures (private mode) are ignored.
- The contact form stores nothing: it builds a `mailto:` link and the visitor's own email app sends the message.
- Source files are stored in the public GitHub repository; release `v1.0` is tagged.

## Design decisions and trade-offs

### D1 — One page with anchors instead of several pages
- **Chosen:** single `index.html` with 8 sections, plus `404.html`.
- **Pros:** every section is one click away (NFR-02); one header and one language state; fewer files to translate and upload; simpler testing.
- **Cons:** a long page on mobile; sections cannot have their own `<title>` or URL for search engines; the whole page loads at once (acceptable: under 500 KB).

### D2 — Client-side i18n dictionary instead of separate HTML files per language
- **Chosen:** one `i18n.js` with three languages applied by JavaScript, Kazakh also written in the HTML.
- **Pros:** one structure for all languages, so translations stay consistent; switching is instant without reloading; adding a language means adding one object.
- **Cons:** Russian and English need JavaScript (Kazakh does not); search engines mainly index the Kazakh version; the Kazakh text exists twice (HTML and `i18n.js`) — a Node check confirms they match.

### D3 — `mailto:` contact form instead of a server-side form
- **Chosen:** client-side validation, then the visitor's email app opens.
- **Pros:** no server code, no stored personal data, no spam bot inbox, works on free hosting (InfinityFree restricts PHP `mail()`).
- **Cons:** visitors without a configured email app cannot send from the form (the email address is shown as an alternative); I cannot confirm delivery.

### D4 — Tailwind compiled locally instead of the Play CDN
- **Chosen:** Tailwind CLI builds `src/css/styles.css` (15 KB, minified), which is committed.
- **Pros:** no third-party request, small file, works offline, design tokens in one place.
- **Cons:** CSS must be rebuilt (`npm run build:css`) after changing classes; the compiled file is less readable.

### D5 — No authentication
- **Chosen:** no login. All content is public and nothing private is stored on the site.
- **Pros:** no credentials to protect, no false sense of security from a cosmetic login.
- **Cons:** private photos or content cannot be added later without a real, server-side access control.

## Reused components

| Component | Use | Source | License |
|---|---|---|---|
| Tailwind CSS v4 (CLI, compiled output) | Utility CSS | https://tailwindcss.com | MIT |
| Inter (Regular, Bold) | Font, includes Kazakh Cyrillic letters | https://github.com/rsms/inter | SIL OFL 1.1 |

Everything else (HTML, JavaScript, menu icon, layout) was written for this project with Claude Code and reviewed by me. Both components are also listed in `LICENSES.md`.
