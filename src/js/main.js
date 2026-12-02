/*
 * Site behaviour (one IIFE, used by index.html and 404.html):
 *   1. Language switching (KK / RU / EN, localStorage, ?lang=)
 *   2. Mobile menu (below lg)
 *   3. Scroll reveal (off under prefers-reduced-motion)
 *   4. Contact form validation and mailto: link
 *   5. checkI18n() developer check in the browser console
 * Texts come from I18N (js/i18n.js, loaded before this file).
 */
(function () {
  "use strict";

  const LANGS = ["kk", "ru", "en"];
  const DEFAULT_LANG = "kk";
  const STORAGE_KEY = "site-lang";

  let currentLang = DEFAULT_LANG;

  // Live media query: reflects the user's OS "reduce motion" setting.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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

  /**
   * Short fade after a language switch. The text is already replaced (so lang,
   * aria-pressed and texts change instantly); the page just fades back in from 30%.
   */
  function playLanguageFade() {
    if (reducedMotion.matches) return;
    const root = document.documentElement;
    root.classList.add("lang-switching");
    void root.offsetWidth; // force the browser to apply the 30% state before removing it
    root.classList.remove("lang-switching");
  }

  function setLanguage(lang) {
    if (!LANGS.includes(lang) || lang === currentLang) return;
    applyLanguage(lang);
    saveLang(lang);
    updateUrl(lang);
    playLanguageFade();
  }

  function initLanguageSwitcher() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      button.addEventListener("click", function () {
        setLanguage(button.dataset.lang);
      });
    });
    applyLanguage(getInitialLang());
  }

  /* ---------- Mobile menu ---------- */

  /**
   * The menu button only exists for small screens (hidden by CSS from lg up).
   * Opening/closing toggles aria-expanded on the button and .is-open on the nav.
   */
  function initMobileMenu() {
    const button = document.querySelector('[data-testid="menu"]');
    if (!button) return;
    const nav = document.getElementById(button.getAttribute("aria-controls"));
    if (!nav) return;

    function isOpen() {
      return button.getAttribute("aria-expanded") === "true";
    }

    function setOpen(open) {
      button.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }

    button.hidden = false;

    button.addEventListener("click", function () {
      setOpen(!isOpen());
    });

    // Choosing a section closes the menu.
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    // Escape closes the menu and returns focus to the button.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        button.focus();
      }
    });
  }

  /* ---------- Scroll reveal ---------- */

  /**
   * Sections below the intro fade/slide in when they enter the viewport.
   * The hiding class is added here (not in HTML), so without JS, without
   * IntersectionObserver or with reduced motion everything is simply visible.
   */
  function initScrollReveal() {
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // reveal once, never hide again
      });
    }, { rootMargin: "0px 0px -10% 0px" });

    document.querySelectorAll('[data-section]:not([data-section="intro"])').forEach(function (section) {
      section.classList.add("reveal");
      observer.observe(section);
    });
  }

  /* ---------- Contact form ---------- */

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Some mail apps ignore or cut off longer mailto: links. Cyrillic letters take
  // 6 URL characters each (%D0%B0), so a long message can easily exceed this.
  const MAX_MAILTO_LENGTH = 1800;

  /** Returns the i18n key of the field's error, or "" if the value is valid. */
  function validateField(field) {
    const value = field.value.trim();
    if (field.name === "name") return value.length >= 2 ? "" : "form.error.name";
    if (field.name === "email") {
      if (!value) return "form.error.emailRequired";
      return EMAIL_PATTERN.test(value) ? "" : "form.error.emailInvalid";
    }
    if (field.name === "message") return value.length >= 10 ? "" : "form.error.message";
    return "";
  }

  /**
   * Shows a translated message in an element (empty key = clear it).
   * Setting data-i18n means applyLanguage() re-translates it on a language switch.
   */
  function setMessage(el, key) {
    if (key) {
      el.dataset.i18n = key;
      el.textContent = t(key);
    } else {
      delete el.dataset.i18n;
      el.textContent = "";
    }
  }

  /** Error text under the field (linked via aria-describedby) plus aria-invalid. */
  function showFieldError(field, key) {
    setMessage(document.getElementById(field.id + "-error"), key);
    if (key) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
  }

  /** Builds "mailto:address?subject=...&body=..." from the form's own action attribute. */
  function buildMailto(form, name, email, message) {
    const subject = t("form.mailSubject") + ": " + name;
    const body = message + "\n\n— " + name + "\n" + email;
    return form.getAttribute("action") +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = document.getElementById("contact-form-status");
    let announceTimer = 0;

    /**
     * Sets the status (aria-live) text so that it is announced every time, even if it is
     * the same as before: clear the region first, then put the text back a moment later.
     */
    function announce(key) {
      window.clearTimeout(announceTimer);
      setMessage(status, "");
      announceTimer = window.setTimeout(function () { setMessage(status, key); }, 100);
    }

    const fields = Array.from(form.querySelectorAll("input, textarea"));

    // JS validates with translated messages; without JS the browser's own validation stays on.
    form.noValidate = true;

    form.addEventListener("submit", function (event) {
      event.preventDefault(); // never let the browser submit the form itself

      let firstInvalid = null;
      fields.forEach(function (field) {
        const key = validateField(field);
        showFieldError(field, key);
        if (key && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        announce("form.status.errors");
        firstInvalid.focus();
        return;
      }

      const value = function (name) { return form.elements.namedItem(name).value.trim(); };
      const mailto = buildMailto(form, value("name"), value("email"), value("message"));

      // Too long for a mailto: link: ask to shorten the message, do not open the mail app.
      if (mailto.length > MAX_MAILTO_LENGTH) {
        const messageField = form.elements.namedItem("message");
        showFieldError(messageField, "form.error.tooLong");
        announce("form.status.errors");
        messageField.focus();
        return;
      }

      announce("form.status.success");
      window.location.href = mailto;
    });

    // Once a field shows an error, re-check it while typing so the error disappears when fixed.
    fields.forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.hasAttribute("aria-invalid")) showFieldError(field, validateField(field));
      });
    });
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
  // If i18n.js did not load, stop before adding html.js: the page stays in its
  // no-JS state (Kazakh text, nav always open) instead of hiding the mobile nav.
  if (typeof I18N === "undefined") return;

  // Marks that JS is running; CSS only collapses the mobile nav when this class is present.
  document.documentElement.classList.add("js");
  // The menu goes first, so an error in a later step can never leave the nav collapsed without its button.
  initMobileMenu();
  initLanguageSwitcher();
  initContactForm();
  initScrollReveal();
})();
