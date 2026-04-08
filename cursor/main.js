(function () {
  "use strict";

  var header = document.querySelector("[data-header]");
  var nav = document.querySelector("[data-nav]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navLinks = nav ? nav.querySelectorAll('a[href^="#"]') : [];

  function setNavOpen(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    if (header) header.classList.toggle("site-header--nav-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      setNavOpen(open);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 899px)").matches) {
        setNavOpen(false);
      }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("is-open")) {
      setNavOpen(false);
    }
  });

  /* Scroll: subtle header shadow */
  var lastScroll = 0;
  window.addEventListener(
    "scroll",
    function () {
      var y = window.scrollY || 0;
      if (!header) return;
      if (y > 24 && lastScroll <= 24) {
        header.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.35)";
      } else if (y <= 24) {
        header.style.boxShadow = "";
      }
      lastScroll = y;
    },
    { passive: true }
  );

  /* Intersection reveal */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll("[data-reveal]");

  if (!reduceMotion && revealEls.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Count-up for hero stats */
  function animateCount(el, target, duration) {
    var start = 0;
    var startTime = null;

    function frame(now) {
      if (!startTime) startTime = now;
      var t = Math.min((now - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      var value = Math.round(start + (target - start) * eased);
      el.textContent = String(value);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(frame);
  }

  var statNums = document.querySelectorAll("[data-count]");
  if (!reduceMotion && statNums.length && "IntersectionObserver" in window) {
    var statsIo = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var raw = el.getAttribute("data-count");
          var target = raw ? parseInt(raw, 10) : 0;
          if (!Number.isNaN(target)) {
            animateCount(el, target, 1200);
          }
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    statNums.forEach(function (el) {
      statsIo.observe(el);
    });
  } else {
    statNums.forEach(function (el) {
      var raw = el.getAttribute("data-count");
      var target = raw ? parseInt(raw, 10) : 0;
      if (!Number.isNaN(target)) el.textContent = String(target);
    });
  }

  /* Demo form — no network */
  var form = document.getElementById("contact-form");
  var statusEl = document.querySelector("[data-form-status]");

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      statusEl.hidden = false;
      statusEl.classList.remove("is-error");
      statusEl.textContent = "デモのため送信は行っていません。入力内容はブラウザ内のみです。";
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = "送信済み（デモ）";
      }
    });
  }
})();
