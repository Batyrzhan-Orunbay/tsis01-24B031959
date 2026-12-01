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
