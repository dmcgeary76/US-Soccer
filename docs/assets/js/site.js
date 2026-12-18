/* Soccer at Schools x Clever launchpad
   Plain JS, no dependencies. Works from file:// and GitHub Pages.

   PASSCODE GATE: this is a courtesy gate, not security. The page content is
   still in the HTML source. Never put anything sensitive on this site.
   To change the passcode, run in a browser console or Node:
     launchpadHash("new-passcode")
   and paste the result into GATE_HASH below. */

(function () {
  "use strict";

  var GATE_HASH = "3e68317";          // FNV-1a 32-bit hex of the passcode
  var GATE_KEY = "ussf-launchpad-ok"; // sessionStorage key

  function fnv1a(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16);
  }
  window.launchpadHash = fnv1a;

  var body = document.body;
  body.classList.remove("no-js");

  function store(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }

  function unlock() {
    body.classList.remove("locked");
    store(GATE_KEY, "1");
    var h = document.getElementById("main-title");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  if (read(GATE_KEY) === "1") {
    body.classList.remove("locked");
  } else {
    body.classList.add("locked");
  }

  var form = document.getElementById("gate-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("gate-pass");
      var err = document.getElementById("gate-error");
      var val = (input.value || "").trim().toLowerCase();
      if (fnv1a(val) === GATE_HASH) {
        err.textContent = "";
        store("ussf-pass", val); // lets the sandbox page open without asking again
        unlock();
      } else {
        err.textContent = "That passcode didn't match. Check the email from your Clever team.";
        input.select();
      }
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scroll spy ---------- */
  var links = nav ? Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']")) : [];
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove("active"); });
          map[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }

  /* ---------- Lifecycle stepper ---------- */
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step[data-step]"));
  function showStep(n) {
    steps.forEach(function (s) {
      var on = s.getAttribute("data-step") === n;
      s.setAttribute("aria-pressed", on ? "true" : "false");
      var d = document.getElementById("step-" + s.getAttribute("data-step"));
      if (d) d.hidden = !on;
    });
  }
  steps.forEach(function (s) {
    s.addEventListener("click", function () { showStep(s.getAttribute("data-step")); });
  });
  if (steps.length) showStep("1");

  /* ---------- Build checklist (saved in this browser only) ---------- */
  var CK = "ussf-launchpad-checklist";
  var boxes = Array.prototype.slice.call(document.querySelectorAll(".checklist input[type=checkbox]"));
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(CK) || "{}"); } catch (e) { saved = {}; }
  function updateProgress() {
    var done = boxes.filter(function (b) { return b.checked; }).length;
    var p = document.getElementById("check-progress");
    if (p) p.textContent = done + " of " + boxes.length + " done (saved in this browser only)";
  }
  boxes.forEach(function (b) {
    if (saved[b.id]) b.checked = true;
    b.addEventListener("change", function () {
      saved[b.id] = b.checked;
      try { localStorage.setItem(CK, JSON.stringify(saved)); } catch (e) {}
      updateProgress();
    });
  });
  updateProgress();

  /* ---------- FAQ search and filters ---------- */
  var faqs = Array.prototype.slice.call(document.querySelectorAll("details.faq"));
  var search = document.getElementById("faq-search");
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".faq-tools button[data-topic]"));
  var activeTopic = "all";
  function applyFaq() {
    var q = search ? search.value.trim().toLowerCase() : "";
    var shown = 0;
    faqs.forEach(function (f) {
      var topicOk = activeTopic === "all" || f.getAttribute("data-topic") === activeTopic;
      var textOk = !q || f.textContent.toLowerCase().indexOf(q) !== -1;
      var show = topicOk && textOk;
      f.style.display = show ? "" : "none";
      if (show) shown++;
    });
    var empty = document.getElementById("faq-empty");
    if (empty) empty.style.display = shown ? "none" : "block";
  }
  if (search) search.addEventListener("input", applyFaq);
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      activeTopic = b.getAttribute("data-topic");
      filterBtns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      applyFaq();
    });
  });
})();
