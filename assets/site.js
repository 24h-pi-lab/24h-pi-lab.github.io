/* 24h.pi.lab — tiny site script: language toggle (EN/KO), mobile nav, copy buttons.
   No external requests, no cookies, no tracking. */
(function () {
  "use strict";

  var STORAGE_KEY = "24h_lang";
  var root = document.documentElement;

  function applyLang(lang) {
    lang = lang === "ko" ? "ko" : "en";
    root.setAttribute("lang", lang);

    document.querySelectorAll("[data-en]").forEach(function (el) {
      var val = el.getAttribute(lang === "ko" ? "data-ko" : "data-en");
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll("[data-en-html]").forEach(function (el) {
      var val = el.getAttribute(lang === "ko" ? "data-ko-html" : "data-en-html");
      if (val !== null) el.innerHTML = val;
    });

    document.querySelectorAll("[data-only]").forEach(function (el) {
      el.hidden = el.getAttribute("data-only") !== lang;
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    var metaDesc = document.querySelector('meta[name="description"][data-en]');
    if (metaDesc) {
      var desc = metaDesc.getAttribute(lang === "ko" ? "data-ko" : "data-en");
      if (desc) metaDesc.setAttribute("content", desc);
    }
  }

  var initial = "en";
  try {
    var params = new URLSearchParams(window.location.search);
    initial = params.get("lang") || window.localStorage.getItem(STORAGE_KEY) || "en";
  } catch (e) {
    /* storage blocked — stay on English */
  }
  applyLang(initial);

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-set-lang");
      applyLang(lang);
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
    });
  });

  /* mobile navigation */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target && event.target.tagName === "A") {
        nav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* copy buttons: <button data-copy="prev"> or data-copy="#selector" */
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (e) {}
    document.body.removeChild(ta);
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selector = btn.getAttribute("data-copy");
      var target = null;
      if (selector === "prev") {
        var wrap = btn.closest(".code-wrap");
        if (wrap) target = wrap.querySelector("pre");
      } else {
        target = document.querySelector(selector);
      }
      if (!target) return;
      var text = target.innerText;
      var finish = function () {
        var old = btn.getAttribute("data-label") || btn.textContent;
        btn.setAttribute("data-label", old);
        btn.textContent = "Copied ✓";
        btn.classList.add("copied");
        window.setTimeout(function () {
          btn.textContent = old;
          btn.classList.remove("copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(finish).catch(function () {
          fallbackCopy(text, finish);
        });
      } else {
        fallbackCopy(text, finish);
      }
    });
  });
})();
