(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var headerEl = document.querySelector(".site-header");
  function syncHeaderHeight() {
    if (!headerEl) return;
    document.documentElement.style.setProperty("--header-offset", headerEl.offsetHeight + "px");
  }
  syncHeaderHeight();
  window.addEventListener("resize", syncHeaderHeight);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncHeaderHeight);
  }

  /* Current year in footer */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Mobile menu */
  var toggle = document.getElementById("mobile-menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var overlay = document.getElementById("menu-overlay");

  function openMenu() {
    if (!mobileNav || !toggle) return;
    mobileNav.hidden = false;
    mobileNav.classList.add("is-active");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
    if (overlay) {
      overlay.hidden = false;
      overlay.classList.add("is-active");
    }
    toggle.setAttribute("aria-label", "Close menu");
    var firstLink = mobileNav.querySelector("a");
    if (firstLink) {
      firstLink.focus();
    }
  }

  function closeMenu() {
    if (!mobileNav || !toggle) return;
    mobileNav.classList.remove("is-active");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
    if (overlay) {
      overlay.classList.remove("is-active");
      overlay.hidden = true;
    }
    toggle.setAttribute("aria-label", "Open menu");
    mobileNav.hidden = true;
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      if (mobileNav.classList.contains("is-active")) {
        closeMenu();
      } else {
        syncHeaderHeight();
        openMenu();
      }
    });

    if (overlay) {
      overlay.addEventListener("click", closeMenu);
    }

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("is-active")) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* Smooth scroll: offset for sticky header */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      if (id === "#top") {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        if (history.replaceState) {
          history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        return;
      }
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      syncHeaderHeight();
      var headerOffset = headerEl ? headerEl.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 8;
      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      if (history.replaceState) {
        history.replaceState(null, "", id);
      }
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });

  /* Tabs (process) */
  var tabsRoot = document.querySelector("[data-tabs]");
  if (tabsRoot) {
    var tabButtons = tabsRoot.querySelectorAll('[role="tab"]');
    var tabPanels = tabsRoot.querySelectorAll('[role="tabpanel"]');

    function activateTab(selected) {
      tabButtons.forEach(function (btn) {
        var isSel = btn === selected;
        btn.setAttribute("aria-selected", isSel ? "true" : "false");
        btn.tabIndex = isSel ? 0 : -1;
      });
      tabPanels.forEach(function (panel) {
        var controls = selected.getAttribute("aria-controls");
        var show = panel.id === controls;
        panel.hidden = !show;
      });
    }

    tabButtons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        activateTab(btn);
      });
      btn.addEventListener("keydown", function (e) {
        var last = tabButtons.length - 1;
        var nextIndex = index;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          nextIndex = index === last ? 0 : index + 1;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          nextIndex = index === 0 ? last : index - 1;
        } else if (e.key === "Home") {
          e.preventDefault();
          nextIndex = 0;
        } else if (e.key === "End") {
          e.preventDefault();
          nextIndex = last;
        } else {
          return;
        }
        tabButtons[nextIndex].focus();
        activateTab(tabButtons[nextIndex]);
      });
    });
  }

  /* FAQ accordion */
  var accordion = document.querySelector("[data-accordion]");
  if (accordion) {
    accordion.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        var panelId = trigger.getAttribute("aria-controls");
        var panel = panelId ? document.getElementById(panelId) : null;
        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        if (panel) {
          panel.hidden = expanded;
        }
      });
    });
  }

  /* Reveal on scroll */
  if (!prefersReducedMotion) {
    var revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
