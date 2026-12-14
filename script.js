/* ============================================================
   AKOLADE ROKEEB AFOLABI: portfolio behaviour
   No dependencies. Everything below is progressive enhancement.
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isMobile = () => window.matchMedia("(max-width: 1020px)").matches;

  const lockPage = (on) => {
    document.documentElement.classList.toggle("modal-open", on);
    document.body.classList.toggle("modal-open", on);
  };

  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("on"), 2800);
  }

  /* ------------------------------------------------------------
     Theme: light is the default, dark is saved per browser
     ------------------------------------------------------------ */
  const themeToggle = $("#themeToggle");
  const themeMeta = $("#themeColor");
  const THEME_COLORS = { light: "#ffffff", dark: "#0d0e11" };

  function applyTheme(mode) {
    const dark = mode === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    if (themeMeta) themeMeta.setAttribute("content", THEME_COLORS[dark ? "dark" : "light"]);
    if (!themeToggle) return;
    const label = dark ? "Switch to light theme" : "Switch to dark theme";
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
  } catch (e) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------
     Projects: rendered from projects.js
     ------------------------------------------------------------ */
  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const ALSO = Array.isArray(window.PORTFOLIO_ALSO) ? window.PORTFOLIO_ALSO : [];

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function projectInitials(project) {
    if (project.mark) return project.mark;
    return String(project.title || "?")
      .replace(/[\u2013-]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  function autoArt(project) {
    const mark = escapeHtml(projectInitials(project));
    const category = escapeHtml(String(project.category || "").toLowerCase());
    const status = escapeHtml(String(project.status || "").toUpperCase());
    const tags = (Array.isArray(project.tags) ? project.tags : [])
      .slice(0, 2)
      .map(escapeHtml)
      .join(" · ");
    return `<svg viewBox="0 0 340 190">
      <circle class="wa-auto-ring" cx="170" cy="97" r="55" />
      <circle class="wa-auto-ring wa-auto-ring-2" cx="170" cy="97" r="37" />
      <circle class="wa-auto-dot" cx="170" cy="42" r="4" />
      <text class="wa-auto-mark" x="170" y="108" text-anchor="middle">${mark}</text>
      <text class="wa-accent" x="24" y="34">${status}</text>
      <text class="wa-caption" x="24" y="48">${category}</text>
      <text class="wa-caption" x="316" y="168" text-anchor="end">${tags}</text>
    </svg>`;
  }

  function projectCard(project) {
    const id = escapeHtml(project.id);
    const art = project.art || autoArt(project);
    const artClass = escapeHtml(project.artClass || "art-auto");
    const tags = Array.isArray(project.tags) ? project.tags : [];
    const foot = project.live
      ? '<a class="work-live" href="' + escapeHtml(project.live) + '" target="_blank" rel="noopener">Visit site <span>↗</span></a>'
      : tags.length
        ? '<span class="work-tag">' + escapeHtml(tags[0]) + "</span>"
        : "<span></span>";
    return '<article class="work-card reveal tilt">' +
      '<div class="work-art ' + artClass + '" aria-hidden="true">' + art + "</div>" +
      '<div class="work-body">' +
      '<div class="work-meta"><span>' + escapeHtml(project.category || "") + "</span><span>" + escapeHtml(project.status || "") + "</span></div>" +
      "<h3>" + escapeHtml(project.title || "") + "</h3>" +
      "<p>" + escapeHtml(project.blurb || "") + "</p>" +
      '<div class="work-foot">' + foot +
      '<button class="case-btn" type="button" data-case="' + id + '">Case file <span>→</span></button>' +
      "</div></div></article>";
  }

  function renderProjects() {
    const grid = $("#workGrid");
    if (grid) grid.innerHTML = PROJECTS.map(projectCard).join("");
    const list = $("#alsoList");
    if (list) {
      list.innerHTML = ALSO.map((item) =>
        '<li><span class="also-name">' + escapeHtml(item.name) + '</span><span class="also-meta">' + escapeHtml(item.meta) + "</span></li>"
      ).join("");
    }
  }

  renderProjects();

  /* ------------------------------------------------------------
     Entrance + word splitting
     ------------------------------------------------------------ */
  requestAnimationFrame(() => document.body.classList.add("loaded"));

  function splitWords(root) {
    if (!root || root.dataset.split === "1") return;
    root.dataset.split = "1";
    let index = 0;

    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement("span");
              span.className = "w";
              span.style.setProperty("--i", index++);
              span.textContent = part;
              frag.appendChild(span);
            }
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== "BR" && !child.classList.contains("w")) {
          walk(child);
        }
      });
    };

    walk(root);
  }

  $$(".split").forEach(splitWords);

  /* Footer letters */
  const footerWord = $("#footerWord");
  if (footerWord && !footerWord.dataset.split) {
    footerWord.dataset.split = "1";
    const letters = footerWord.textContent.trim().split("");
    footerWord.textContent = "";
    letters.forEach((letter, i) => {
      const span = document.createElement("span");
      span.className = "fw-l";
      span.style.setProperty("--i", i);
      span.textContent = letter;
      footerWord.appendChild(span);
    });
  }

  /* ------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------ */
  const revealTargets = $$(".reveal, .split, .about-line, .timeline > li, .footer-word");

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("in");
          if (el.classList.contains("about-line")) el.classList.add("on");
          if (el.matches(".timeline > li")) el.classList.add("in");
          if (el.classList.contains("footer-word")) el.classList.add("in");
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => {
      el.classList.add("in");
      if (el.classList.contains("about-line")) el.classList.add("on");
    });
  }

  /* About lines: light them up as the reader reaches them */
  if ("IntersectionObserver" in window) {
    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("on");
        });
      },
      { threshold: 0.55, rootMargin: "-12% 0px -22% 0px" }
    );
    $$(".about-line").forEach((line) => lineObserver.observe(line));
  }

  /* ------------------------------------------------------------
     Counters
     ------------------------------------------------------------ */
  const counters = $$("[data-count]");
  if (counters.length) {
    const runCounter = (el) => {
      const target = Number(el.dataset.count) || 0;
      if (reduceMotion) {
        el.textContent = String(target);
        return;
      }
      const start = performance.now();
      const duration = 1350;
      const tick = (now) => {
        const t = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = String(Math.round(target * eased));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------
     Header: scroll spy, sliding pill, auto-hide, burger
     ------------------------------------------------------------ */
  const topbar = $(".topbar");
  const navLinks = $("#navLinks");
  const navPill = $("#navPill");
  const burger = $("#burger");
  const navAnchors = $$("#navLinks a");
  const sections = navAnchors
    .map((a) => $(a.getAttribute("href")))
    .filter(Boolean);

  let currentSection = null;
  function setActiveLink(id) {
    if (id === currentSection) return;
    currentSection = id;
    navAnchors.forEach((a) => a.classList.toggle("lit", a.getAttribute("href") === "#" + id));
    moveNavPill();
  }

  function moveNavPill() {
    if (!navPill || !navLinks || isMobile()) return;
    const active = navAnchors.find((a) => a.classList.contains("lit"));
    if (!active) {
      navPill.style.opacity = "0";
      return;
    }
    navPill.style.left = active.offsetLeft + "px";
    navPill.style.width = active.offsetWidth + "px";
    navPill.style.opacity = "1";
  }

  if (sections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));

    const edgeSpy = () => {
      if (window.scrollY < 120) {
        currentSection = null;
        navAnchors.forEach((a) => a.classList.remove("lit"));
        if (navPill) navPill.style.opacity = "0";
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        setActiveLink("contact");
      }
    };
    window.addEventListener("scroll", edgeSpy, { passive: true });
  }

  /* Hide the bar on the way down, bring it back on the way up */
  let lastScrollY = window.scrollY;
  let tickingScroll = false;
  function onScrollFrame() {
    const y = window.scrollY;
    const delta = y - lastScrollY;

    const progress = $("#progressBar");
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? clamp((y / max) * 100, 0, 100) : 0) + "%";
    }

    if (topbar && !document.body.classList.contains("modal-open")) {
      const menuOpen = navLinks && navLinks.classList.contains("open");
      if (!menuOpen && y > 380 && delta > 5) topbar.classList.add("hide");
      else if (delta < -4 || y < 300) topbar.classList.remove("hide");
    }

    lastScrollY = y;
    tickingScroll = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!tickingScroll) {
        tickingScroll = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  if (burger && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
    };

    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    navAnchors.forEach((a) => {
      a.addEventListener("click", () => {
        closeMenu();
        if (topbar) topbar.classList.remove("hide");
      });
    });

    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      if (navLinks.contains(e.target) || burger.contains(e.target)) return;
      closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        closeMenu();
        burger.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (!isMobile()) closeMenu();
      moveNavPill();
    });
  }

  window.addEventListener("load", moveNavPill);

  /* ------------------------------------------------------------
     Hero: glyph parallax + portrait tilt
     ------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    const hero = $("#hero");
    const layers = $$(".glyph-layer");
    const portraitWrap = $(".portrait-wrap");
    const portrait = $(".portrait");

    if (hero && layers.length) {
      let gx = 0;
      let gy = 0;
      let targetX = 0;
      let targetY = 0;
      let raf = null;

      const glyphTick = () => {
        gx += (targetX - gx) * 0.09;
        gy += (targetY - gy) * 0.09;
        hero.style.setProperty("--gx", gx.toFixed(2) + "px");
        hero.style.setProperty("--gy", gy.toFixed(2) + "px");
        if (Math.abs(targetX - gx) > 0.1 || Math.abs(targetY - gy) > 0.1) {
          raf = requestAnimationFrame(glyphTick);
        } else {
          raf = null;
        }
      };

      hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 26;
        targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        if (!raf) raf = requestAnimationFrame(glyphTick);
      });

      hero.addEventListener("mouseleave", () => {
        targetX = 0;
        targetY = 0;
        if (!raf) raf = requestAnimationFrame(glyphTick);
      });
    }

    if (portrait && portraitWrap) {
      portraitWrap.addEventListener("mousemove", (e) => {
        const rect = portraitWrap.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        portrait.style.transform =
          "rotateX(" + (-py * 9).toFixed(2) + "deg) rotateY(" + (px * 11).toFixed(2) + "deg) translateY(-2px)";
      });
      portraitWrap.addEventListener("mouseleave", () => {
        portrait.style.transform = "";
      });
    }

    /* Subtle 3D tilt on project cards */
    $$(".tilt").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--ry", (px * 5).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-py * 4).toFixed(2) + "deg");
      });
      card.addEventListener("mouseleave", () => {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      });
    });
  }

  /* Portrait bounce on click (works on touch too) */
  const heroPortrait = $(".portrait");
  if (heroPortrait) {
    heroPortrait.addEventListener("click", () => {
      if (reduceMotion) return;
      heroPortrait.classList.remove("is-bouncing");
      void heroPortrait.offsetWidth;
      heroPortrait.classList.add("is-bouncing");
    });
    heroPortrait.addEventListener("animationend", () => {
      heroPortrait.classList.remove("is-bouncing");
    });
  }

  /* ------------------------------------------------------------
     Lab tabs
     ------------------------------------------------------------ */
  const labTabs = $$(".lab-tab");
  const labPanels = $$(".demo-panel");
  const tabPill = $("#tabPill");
  const labTabsWrap = $(".lab-tabs");

  function moveTabPill() {
    if (!tabPill || !labTabsWrap) return;
    const active = labTabs.find((t) => t.getAttribute("aria-selected") === "true");
    if (!active) return;
    tabPill.style.left = active.offsetLeft + "px";
    tabPill.style.width = active.offsetWidth + "px";
    tabPill.style.opacity = "1";
  }

  function selectTab(tab, focus) {
    if (!tab) return;
    labTabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle("is-on", on);
    });
    labPanels.forEach((panel) => {
      const on = panel.id === tab.getAttribute("aria-controls");
      panel.hidden = !on;
      panel.classList.toggle("is-on", on);
    });
    moveTabPill();
    if (focus) tab.focus({ preventScroll: true });
  }

  labTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = labTabs[(i + 1) % labTabs.length];
      if (e.key === "ArrowLeft") next = labTabs[(i - 1 + labTabs.length) % labTabs.length];
      if (e.key === "Home") next = labTabs[0];
      if (e.key === "End") next = labTabs[labTabs.length - 1];
      if (next) {
        e.preventDefault();
        selectTab(next, true);
      }
    });
  });

  requestAnimationFrame(moveTabPill);
  window.addEventListener("load", moveTabPill);
  window.addEventListener("resize", moveTabPill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveTabPill);

  /* ------------------------------------------------------------
     Demo 01: proxy
     ------------------------------------------------------------ */
  const proxyPanel = $("#panel-proxy");
  const proxySaved = $("#proxySaved");
  const proxyCache = $("#proxyCache");
  const proxyLatency = $("#proxyLatency");
  const proxyLog = $("#proxyLog");
  const proxyRun = $("#proxyRun");
  const proxySwitches = $$(".switch", proxyPanel || document);

  function proxyState() {
    let savings = 24;
    proxySwitches.forEach((sw) => {
      if (sw.getAttribute("aria-pressed") === "true") savings += Number(sw.dataset.boost) || 0;
    });
    const h2 = proxySwitches[0] && proxySwitches[0].getAttribute("aria-pressed") === "true";
    const cache = proxySwitches[1] && proxySwitches[1].getAttribute("aria-pressed") === "true";
    const split = proxySwitches[2] && proxySwitches[2].getAttribute("aria-pressed") === "true";
    return {
      savings: clamp(savings, 24, 90),
      cache: cache ? 86 : 41,
      latency: 38 + (h2 ? 0 : 14) + (split ? 0 : 9) + (cache ? 0 : 22),
    };
  }

  function animateNumber(el, from, to, suffix) {
    if (!el) return;
    if (reduceMotion) {
      el.textContent = String(Math.round(to));
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = clamp((now - start) / 650, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(from + (to - from) * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function updateProxy(announce) {
    if (!proxySaved) return;
    const next = proxyState();
    const previous = Number(proxySaved.textContent) || 0;
    animateNumber(proxySaved, previous, next.savings);
    if (proxyCache) proxyCache.textContent = next.cache + "%";
    if (proxyLatency) proxyLatency.textContent = next.latency + "ms";
    if (announce && proxyLog) {
      proxyLog.textContent =
        "[config] split-path " + (proxySwitches[2].getAttribute("aria-pressed") === "true" ? "on" : "off") +
        " · cache " + (proxySwitches[1].getAttribute("aria-pressed") === "true" ? "on" : "off") +
        " · projected saving " + next.savings + "%";
    }
  }

  proxySwitches.forEach((sw) => {
    sw.addEventListener("click", () => {
      const on = sw.getAttribute("aria-pressed") === "true";
      sw.setAttribute("aria-pressed", String(!on));
      updateProxy(true);
    });
  });

  if (proxyRun) {
    proxyRun.addEventListener("click", () => {
      if (!proxyPanel || proxyRun.disabled) return;
      proxyRun.disabled = true;
      proxyPanel.classList.add("is-testing");
      const messages = [
        "[run] opening 3 listeners · http :8080 · https :8443 · admin :9090",
        "[tls] 1,284 sessions handled · HTTP/2 negotiated",
        "[cache] tier-1 78% · tier-2 8% · egress replay saved",
        "[done] " + (proxySaved ? proxySaved.textContent : "90") + "% egress saved · p95 " + (proxyLatency ? proxyLatency.textContent : "38ms"),
      ];
      let i = 0;
      const showNext = () => {
        if (proxyLog) proxyLog.textContent = messages[i];
        i++;
        if (i < messages.length) {
          setTimeout(showNext, reduceMotion ? 120 : 680);
        } else {
          proxyPanel.classList.remove("is-testing");
          proxyRun.disabled = false;
          if (proxyLog) {
            proxyLog.textContent = "[done] " + (proxySaved ? proxySaved.textContent : "90") +
              "% egress saved · 1.24M requests · p95 " + (proxyLatency ? proxyLatency.textContent : "38ms");
          }
        }
      };
      showNext();
    });
  }

  updateProxy(false);

  /* ------------------------------------------------------------
     Demo 02: browser automation runner
     ------------------------------------------------------------ */
  const autoRun = $("#autoRun");
  const autoBrowser = $("#autoBrowser");
  const autoCursor = $("#autoCursor");
  const autoToast = $("#autoToast");
  const autoSteps = $$("#autoSteps li");
  const autoConsole = $("#autoConsole");
  const autoBadge = $("#autoBadge");
  let autoBusy = false;

  const AUTO_STEPS = [
    { step: "launch", target: null, log: "$ playwright chromium --headless=new\n✓ chromium launched · 0.8s" },
    { step: "attach", target: null, log: "✓ CDP session attached · target 1" },
    { step: "check", target: '[data-target="check"]', log: "✓ content check passed · 0 violations" },
    { step: "cooldown", target: '[data-target="cooldown"]', log: "✓ daily limit checked · 2 slots left" },
    { step: "publish", target: ".auto-row.is-target", log: "✓ LinkedIn post published" },
    { step: "journal", target: ".auto-claim", log: "✓ journal appended · 1 entry" },
  ];

  function moveCursorTo(target) {
    if (!autoCursor || !autoBrowser) return;
    const bodyRect = autoBrowser.getBoundingClientRect();
    let x = bodyRect.width * 0.55;
    let y = bodyRect.height * 0.32;

    if (target) {
      const el = typeof target === "string" ? $(target) : target;
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.width || rect.height) {
          x = rect.left - bodyRect.left + rect.width / 2 - 4;
          y = rect.top - bodyRect.top + rect.height / 2 - 2;
        }
      }
    }

    autoCursor.style.left = clamp(x, 6, bodyRect.width - 30) + "px";
    autoCursor.style.top = clamp(y, 6, bodyRect.height - 30) + "px";
  }

  function resetAuto() {
    autoSteps.forEach((li) => li.classList.remove("active", "done"));
    $$(".glow", autoBrowser || document).forEach((el) => el.classList.remove("glow"));
    if (autoToast) autoToast.classList.remove("on");
    if (autoConsole) autoConsole.textContent = "$ run workflow…";
    if (autoBadge) {
      autoBadge.className = "auto-badge is-running";
      autoBadge.textContent = "running";
    }
    moveCursorTo(null);
  }

  if (autoRun && autoBrowser) {
    autoRun.addEventListener("click", () => {
      if (autoBusy) return;
      autoBusy = true;
      autoRun.disabled = true;
      resetAuto();

      const baseDelay = reduceMotion ? 90 : 620;
      let i = 0;

      const advance = () => {
        if (i > 0) {
          const previous = autoSteps[i - 1];
          if (previous) {
            previous.classList.remove("active");
            previous.classList.add("done");
          }
          const prevGlow = $(".glow", autoBrowser);
          if (prevGlow) prevGlow.classList.remove("glow");
        }

        if (i >= AUTO_STEPS.length) {
          if (autoBadge) {
            autoBadge.className = "auto-badge is-done";
            autoBadge.textContent = "done";
          }
          if (autoCursor) {
            autoCursor.classList.add("clicking");
            setTimeout(() => autoCursor.classList.remove("clicking"), 380);
          }
          if (autoToast) autoToast.classList.add("on");
          if (autoConsole) autoConsole.textContent += "\n\n✓ workflow complete · 1 post published · journal updated";
          autoBusy = false;
          autoRun.disabled = false;
          setTimeout(() => autoToast && autoToast.classList.remove("on"), 4200);
          return;
        }

        const config = AUTO_STEPS[i];
        const li = autoSteps[i];
        if (li) li.classList.add("active");
        moveCursorTo(config.target);
        if (config.target) {
          const target = $(config.target);
          if (target) target.classList.add("glow");
        }
        if (autoConsole) {
          autoConsole.textContent += "\n" + config.log;
          autoConsole.scrollTop = autoConsole.scrollHeight;
        }

        i++;
        setTimeout(advance, i === AUTO_STEPS.length ? baseDelay + 380 : baseDelay);
      };

      advance();
    });
  }

  /* ------------------------------------------------------------
     Demo 03: NairaEarn wallet admin
     ------------------------------------------------------------ */
  const walletBalance = $("#walletBalance");
  const walletStatus = $("#walletStatus");
  const walletApprove = $("#walletApprove");
  const walletReject = $("#walletReject");
  const walletReset = $("#walletReset");
  const walletLog = $("#walletLog");
  const walletLedger = $("#walletLedger");
  const walletLedgerInitial = walletLedger ? walletLedger.innerHTML : "";
  let walletResolved = false;

  function naira(n) {
    const parts = Math.abs(n).toFixed(2).split(".");
    return "₦" + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + parts[1];
  }

  function setBalance(next, animate) {
    if (!walletBalance) return;
    const from = Number((walletBalance.textContent || "").replace(/[^\d.]/g, "")) || 0;
    if (!animate || reduceMotion) {
      walletBalance.textContent = naira(next);
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = clamp((now - start) / 700, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      walletBalance.textContent = naira(from + (next - from) * eased);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function resolveWallet(kind) {
    if (walletResolved) return;
    walletResolved = true;

    if (walletApprove) walletApprove.disabled = true;
    if (walletReject) walletReject.disabled = true;
    if (walletReset) walletReset.hidden = false;

    if (kind === "approve") {
      if (walletStatus) {
        walletStatus.className = "wallet-status is-paid";
        walletStatus.textContent = "Paid";
      }
      setBalance(7480, true);
      if (walletLedger) {
        const row = document.createElement("li");
        row.className = "is-new";
        row.innerHTML =
          '<span class="wl-icon wl-out">−</span>' +
          "<div><b>Withdrawal · paid</b><small>just now</small></div>" +
          '<span class="wl-amt wl-minus">−₦5,000.00</span>';
        walletLedger.prepend(row);
      }
      if (walletLog) walletLog.textContent = "[paid] ledger written · available " + naira(7480) + " · request closed";
    } else {
      if (walletStatus) {
        walletStatus.className = "wallet-status is-declined";
        walletStatus.textContent = "Declined";
      }
      if (walletLog) walletLog.textContent = "[declined] request closed · ledger untouched · available " + naira(12480);
    }
  }

  if (walletApprove) walletApprove.addEventListener("click", () => resolveWallet("approve"));
  if (walletReject) walletReject.addEventListener("click", () => resolveWallet("reject"));

  if (walletReset) {
    walletReset.addEventListener("click", () => {
      walletResolved = false;
      if (walletLedger) walletLedger.innerHTML = walletLedgerInitial;
      setBalance(12480, false);
      if (walletStatus) {
        walletStatus.className = "wallet-status is-pending";
        walletStatus.textContent = "Pending";
      }
      if (walletApprove) walletApprove.disabled = false;
      if (walletReject) walletReject.disabled = false;
      walletReset.hidden = true;
      if (walletLog) walletLog.textContent = "[ready] sample withdrawal request";
    });
  }

  /* ------------------------------------------------------------
     Demo 04: DirectShell on Linux
     ------------------------------------------------------------ */
  const linuxDesk = $("#linuxDesk");
  const linuxLog = $("#linuxLog");
  const linuxTree = $("#linuxTree");
  const linuxWindows = $$(".win", linuxDesk || document);
  const linuxSnap = $("#linuxSnap");
  const linuxInspect = $("#linuxInspect");
  const linuxType = $("#linuxType");
  const termTyped = $("#termTyped");
  let linuxBusy = false;

  function linuxSay(message) {
    if (linuxLog) linuxLog.textContent = message;
  }

  function treeHot(name, on) {
    if (!linuxTree) return;
    const node = $('[data-node="' + name + '"]', linuxTree);
    if (node) node.classList.toggle("is-hot", on);
  }

  function focusWindow(win, announce) {
    if (!win) return;
    linuxWindows.forEach((w) => w.classList.toggle("is-focused", w === win));
    if (linuxTree) {
      $$("li", linuxTree).forEach((li) => li.classList.remove("is-hot"));
      treeHot(win.dataset.win, true);
    }
    if (announce) {
      const label = win.dataset.win === "term" ? 'terminal "bash"' : 'frame "Files"';
      linuxSay("[focus] " + label + " · accessibility frame selected");
    }
  }

  linuxWindows.forEach((win) => {
    win.addEventListener("click", () => focusWindow(win, true));
    win.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        focusWindow(win, true);
      }
    });
  });

  if (linuxTree) {
    $$("li", linuxTree).forEach((li) => {
      li.addEventListener("click", () => {
        const name = li.dataset.node;
        if (!name) return;
        $$(".glow", linuxDesk || document).forEach((el) => el.classList.remove("glow"));
        const inDesk = $$('[data-node="' + name + '"]', linuxDesk || document);
        inDesk.forEach((el) => el.classList.add("glow"));
        treeHot(name, true);
        linuxSay("[node] " + li.textContent.trim().replace(/^[▾›]\s*/, "") + " selected");
        setTimeout(() => inDesk.forEach((el) => el.classList.remove("glow")), 1800);
      });
    });
  }

  if (linuxSnap && linuxDesk) {
    linuxSnap.addEventListener("click", () => {
      const tiled = linuxDesk.classList.toggle("is-tiled");
      linuxSnap.textContent = tiled ? "Restore windows" : "Tile windows";
      linuxSay(tiled ? "[wm] 2 windows tiled · 50/50 split" : "[wm] window geometry restored");
    });
  }

  if (linuxInspect) {
    linuxInspect.addEventListener("click", () => {
      if (linuxBusy) return;
      linuxBusy = true;
      const focused = $(".win.is-focused", linuxDesk || document) || linuxWindows[0];
      const name = focused && focused.dataset.win === "term" ? "term" : "files";
      const messages = [
        '[at-spi2] walking application "DirectShell"',
        '[tree] frame "' + (name === "term" ? "Terminal" : "Files") + '" · children enumerated',
        '[action] controls resolved · click, type and scroll available',
      ];
      let i = 0;
      const next = () => {
        linuxSay(messages[i]);
        i++;
        if (i < messages.length) setTimeout(next, reduceMotion ? 80 : 520);
        else linuxBusy = false;
      };
      focusWindow(focused, false);
      next();
    });
  }

  if (linuxType && termTyped) {
    linuxType.addEventListener("click", () => {
      if (linuxBusy) return;
      linuxBusy = true;
      const term = $('.win[data-win="term"]', linuxDesk || document);
      if (term) focusWindow(term, false);
      const text = "directshell --status";
      termTyped.textContent = "";
      let i = 0;
      const typed = () => {
        termTyped.textContent = text.slice(0, i);
        i++;
        if (i <= text.length) {
          setTimeout(typed, reduceMotion ? 12 : 55);
        } else {
          linuxSay("[xtest] 21 key events delivered · text committed to terminal");
          linuxBusy = false;
        }
      };
      typed();
    });
  }

  if (linuxWindows.length) focusWindow($('.win[data-win="files"]', linuxDesk || document), false);

  /* ------------------------------------------------------------
     Case study data
     ------------------------------------------------------------ */
  function buildCase(project, index) {
    const tags = Array.isArray(project.tags) ? project.tags : [];
    let sections = Array.isArray(project.sections) && project.sections.length ? project.sections : null;
    if (!sections) {
      const built = [];
      if (project.problem) built.push({ h: "The problem", p: project.problem });
      if (Array.isArray(project.built) && project.built.length) built.push({ h: "What I built", list: project.built });
      if (project.result) built.push({ h: "The result", p: project.result });
      sections = built.length ? built : [{ h: "Overview", p: project.blurb || "" }];
    }
    const fallbackFacts = [
      project.status ? ["Status", project.status] : null,
      project.category ? ["Focus", project.category] : null,
      tags.length ? ["Stack", tags.join(" · ")] : null,
    ].filter(Boolean);
    return {
      n: String(index + 1).padStart(2, "0"),
      title: project.title,
      kicker: project.caseKicker || [project.category, project.status].filter(Boolean).join(" · "),
      hero: project.caseHero || "case-auto",
      mark: project.mark || projectInitials(project),
      lede: project.lede || project.blurb || "",
      facts: Array.isArray(project.facts) && project.facts.length ? project.facts : fallbackFacts,
      secs: sections,
      note: project.note || "",
      link: project.link || (project.live ? ["Open site", project.live] : null),
    };
  }

  const CASES = {};
  PROJECTS.forEach((project, index) => {
    CASES[project.id] = buildCase(project, index);
  });
  const CASE_ORDER = PROJECTS.map((project) => project.id).filter((id) => CASES[id]);
  const caseDialog = $("#caseDialog");
  const caseContent = $("#caseContent");
  const caseClose = $("#caseClose");

  function renderCase(key) {
    const data = CASES[key];
    if (!data || !caseContent) return;
    const nextKey = CASE_ORDER[(CASE_ORDER.indexOf(key) + 1) % CASE_ORDER.length];
    const next = CASES[nextKey];

    const facts = data.facts
      .map((f) => "<div><small>" + escapeHtml(f[0]) + "</small><b>" + escapeHtml(f[1]) + "</b></div>")
      .join("");

    const secs = data.secs
      .map((sec) => {
        let body = "";
        if (sec.list) {
          body = "<ul>" + sec.list.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") + "</ul>";
        } else if (sec.p) {
          body = "<p>" + escapeHtml(sec.p) + "</p>";
        }
        return '<div class="case-sec"><h4>' + escapeHtml(sec.h) + "</h4>" + body + "</div>";
      })
      .join("");

    const note = data.note ? '<p class="case-note">' + escapeHtml(data.note) + "</p>" : "";
    const link = data.link
      ? '<a class="case-link" href="' + data.link[1] + '" target="_blank" rel="noopener">' +
        escapeHtml(data.link[0]) + " <span>↗</span></a>"
      : "";

    caseContent.innerHTML =
      '<div class="case-hero ' + data.hero + '">' +
      '<span class="case-mark" aria-hidden="true">' + escapeHtml(data.mark) + "</span>" +
      '<span class="case-kicker">' + escapeHtml(data.kicker) + "</span>" +
      '<h2 class="case-title" id="caseTitle">' + escapeHtml(data.title) + "</h2>" +
      "</div>" +
      '<div class="case-body">' +
      '<p class="case-lede">' + escapeHtml(data.lede) + "</p>" +
      '<div class="case-facts">' + facts + "</div>" +
      secs + note + link +
      '<button class="case-next" type="button" data-case="' + nextKey + '">' +
      "<span>Next case · " + escapeHtml(next.n) + "</span>" +
      "<b>" + escapeHtml(next.title) + " →</b>" +
      "</button>" +
      "</div>";

    const nextBtn = $(".case-next", caseContent);
    if (nextBtn) nextBtn.addEventListener("click", () => openCase(nextKey));

    const shell = $(".case-shell", caseDialog || document);
    if (shell) shell.scrollTop = 0;
  }

  function openCase(key) {
    if (!caseDialog) return;
    renderCase(key);
    if (!caseDialog.open) {
      caseDialog.showModal();
      lockPage(true);
    }
  }

  $$("[data-case]").forEach((btn) => {
    if (btn.classList.contains("case-next")) return;
    btn.addEventListener("click", () => openCase(btn.dataset.case));
  });

  if (caseDialog) {
    if (caseClose) caseClose.addEventListener("click", () => caseDialog.close());
    caseDialog.addEventListener("click", (e) => {
      if (e.target === caseDialog) caseDialog.close();
    });
    caseDialog.addEventListener("close", () => {
      if (!document.querySelector("dialog[open]")) lockPage(false);
    });
  }

  /* ------------------------------------------------------------
     Acotec: scripted CV assistant
     ------------------------------------------------------------ */
  const CHAT_KB = [
    {
      keys: ["proxy project", "mitm", "proxy", "bandwidth", "tls", "http/2", "caching", "network"],
      a:
        "MITM Proxy Infrastructure: a multi-port proxy (HTTP, HTTPS plus an admin port) with TLS handling and HTTP/2 traffic analysis. Split-path routing and two-tier caching cut measured bandwidth by about 90% in the deployed setup.\n\nIt's the project I'd point to for network depth.",
    },
    {
      keys: ["nairaearn", "naira earn", "naira", "wallet", "withdrawal", "payout", "earning platform"],
      a:
        "NairaEarn is online at nairaearn.com.ng: React front end, Neon Postgres, Render and Cloudflare. It has user, admin and advertiser roles, reward rules, a wallet ledger and admin-approved withdrawals.\n\nHonest status: online with real accounts, but the formal security review is still pending. It is running, not finished.",
    },
    {
      keys: ["directshell", "at-spi2", "atspi2", "d-bus", "dbus", "xtest", "accessibility", "linux port"],
      a:
        "DirectShell is an open-source AI desktop tool. I did Linux compatibility testing for its port: AT-SPI2 over D-Bus for accessibility trees, XTEST for input, and window enumeration and tiling. I found focus and popup bugs on real Linux desktops and wrote exact reproduction steps for the maintainers.",
    },
    {
      keys: ["social-poster", "social poster", "social", "linkedin", "tiktok", "cooldown", "queue"],
      a:
        "Social-poster is a Python queue that publishes to X, LinkedIn and TikTok. It checks content before posting, enforces per-platform cooldowns and daily limits, and keeps an append-only journal. One manual circuit through three apps became one action.",
    },
    {
      keys: ["slipr", "shortlink", "short link", "extension"],
      a:
        "Slipr is a browser extension plus a shortlink service. It creates the link for you instead of making you open a site and fill a form. Small project, clean example of how I like to work: remove the repeated step.",
    },
    {
      keys: ["gesture", "virtual mouse", "webcam", "computer vision", "final-year", "final year"],
      a:
        "The Hand-Gesture Virtual Mouse was my final-year project: a webcam tool that moves the pointer and clicks from hand gestures, with its own control panel. I wrote the full documentation and defended the working demo to my examiners. It passed.",
    },
    {
      keys: [
        "tech stack", "stack", "technologies", "technology", "tools", "languages", "frameworks", "what do you use",
        "python", "javascript", "rust", "php", "dart", "sql", "react", "node", "django", "database", "databases", "postgres", "postgresql", "supabase", "docker", "cloudflare", "vercel",
      ],
      a:
        "Python and JavaScript are the daily tools, with Rust, PHP, Dart and SQL when a project needs them. Web: React, Node.js, Django and REST APIs. Automation: Playwright, Selenium, CDP, Tasker, AutoInput and OCR flows. Systems: AT-SPI2, D-Bus, XTEST, Linux. Infrastructure: PostgreSQL, Neon, Supabase, Cloudflare, Render, Vercel and Docker.",
    },
    {
      keys: ["education", "study", "studied", "university", "degree", "bsc", "b.sc", "school", "oduduwa", "2:1", "nysc", "grade"],
      a:
        "B.Sc. Computer Science, Oduduwa University, Ile-Ife, Second Class Upper (2:1), 2024. NYSC service completed in 2026.\n\nFinal-year project: the hand-gesture virtual mouse.",
    },
    {
      keys: ["experience", "work history", "jobs", "career", "worked", "roles", "employment"],
      a:
        "Three roles in his timeline:\n• Independent Automation Developer, Apr 2022 to present\n• Software Development Team Member, Oduduwa University, Mar 2022 to Dec 2023\n• Computer Hardware & Systems Technician, Ambassador Iwo, Mar 2017 to Nov 2019\n\nNine years from hardware repair to automation and web systems.",
    },
    {
      keys: ["contact", "hire", "hiring", "email", "reach", "available", "availability", "freelance", "job", "linkedin", "twitter", "tiktok", "social", "socials"],
      a:
        "The direct route is akoladerokeeb77@gmail.com. You can also send a message on LinkedIn (linkedin.com/in/harfho), X (x.com/harfho) or TikTok (tiktok.com/@acotec77). He's open to remote software, automation and systems work, based in Nigeria (WAT). There's a résumé download on this page too.\n\nI can't book anything for him. Email is the real inbox.",
    },
    {
      keys: ["where", "based", "location", "nigeria", "timezone", "time zone", "lagos", "remote"],
      a:
        "Based in Nigeria, West Africa Time (WAT, UTC+1). He works remote-first and is open to software, automation and systems roles.",
    },
    {
      keys: ["automation", "automate", "playwright", "tasker", "browser automation", "workflow"],
      a:
        "Automation is the through-line: Android flows with Tasker, AutoInput and AutoTools; browser automation with Playwright, Selenium and CDP; OCR-based steps; and Python glue joining APIs, conditions and screen actions.\n\nThe rule is simple: find the repeated step, measure it, then remove it.",
    },
    {
      keys: ["hardware", "repair", "technician", "laptop", "boot", "bios"],
      a:
        "He spent 2017 to 2019 repairing laptops and desktops: RAM, storage, keyboards, drivers, partitions and BIOS, plus Windows and Linux installs. That's where the debugging instinct came from: understand the machine from the inside.",
    },
    {
      keys: ["projects", "portfolio", "built", "case files", "case study"],
      a: () =>
        PROJECTS.length +
        " main case files: " +
        PROJECTS.map((project) => project.title).join(", ") +
        ".\n\nAlso built: " +
        ALSO.map((item) => item.name).join(", ") +
        ".\n\nOpen any 'Case file' on the page for the full story.",
    },
    {
      keys: ["strength", "strongest", "good at", "weakness", "why hire", "why should"],
      a:
        "Three honest ones: he keeps going: NairaEarn is online and still being developed, with the security review stated plainly. He measures: the proxy result is a measured ~90%, not a vibe. And he writes things down: reproduction steps, ledgers, documentation.\n\nThe weakness: he'd rather go deep on one system than skim ten.",
    },
    {
      keys: ["acotec", "who are you", "what are you", "your name"],
      a:
        "I'm Acotec, the scripted assistant on this page. My answers come from a fixed set built from Akolade's CV. I'm a demo, not a live model.\n\nAsk about the proxy, NairaEarn, the Linux port, his stack or how to reach him.",
    },
    {
      keys: ["resume", "résumé", "cv", "download"],
      a:
        "The downloadable résumé is Akolade_Rokeeb_Afolabi_CV-1.pdf. Use the 'Résumé' button in Contact, or the command menu (Ctrl/⌘ K) → Download résumé.",
    },
    {
      keys: ["thank", "thanks", "cheers"],
      a:
        "Any time. If you want the formal route, email akoladerokeeb77@gmail.com. That inbox reaches him directly.",
    },
    {
      keys: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
      a:
        "Hello. I'm Acotec. Ask me about a project, the stack, education, or how to get in touch.",
    },
    {
      keys: [
        "summary",
        "overview",
        "who is akolade",
        "about akolade",
        "about him",
        "tell me about him",
        "introduce",
        "introduction",
        "background",
        "what does he do",
        "what do you do",
      ],
      a:
        "Akolade Rokeeb Afolabi is a software developer and automation engineer in Nigeria. He builds browser automation, network infrastructure and web products. His main proof: a MITM proxy with TLS handling and HTTP/2 traffic analysis that cut measured bandwidth by about 90% in a deployed setup, and NairaEarn, an online rewards platform he continues to develop, with a formal security review pending. He also does Linux accessibility testing with AT-SPI2, D-Bus and XTEST.",
    },
    {
      keys: [
        "help",
        "what can you do",
        "what can i ask",
        "how does this work",
        "options",
        "topics",
        "commands",
        "what do you know",
      ],
      a:
        "I answer from a fixed set built from Akolade's CV. Ask about the proxy project, NairaEarn, the DirectShell Linux port, Social-poster, Slipr, the gesture mouse, his tech stack, education, work experience, strengths, location, rates or how to hire him.\n\nI'm a scripted demo, not a live model, so I say when I don't know.",
    },
    {
      keys: [
        "rate",
        "cost",
        "price",
        "charge",
        "budget",
        "how much",
        "salary",
        "quote",
        "fee",
      ],
      a:
        "His rates are not listed on this page. The direct route is akoladerokeeb77@gmail.com. Send the scope and timeline, and he can quote.",
    },
  ];

  const CHAT_FALLBACK =
    "I don't have an entry for that. I answer from a fixed CV-based set, so I'd rather say I don't know than invent something.\n\nTry: 'proxy project', 'NairaEarn', 'Linux port', 'tech stack', 'education', 'rates' or 'how can I hire him'.";

  function normalizeChat(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function scoreKey(text, rawKey) {
    const key = normalizeChat(rawKey);
    if (!key) return 0;
    const spaced = " " + text + " ";
    if (key.indexOf(" ") !== -1) {
      return spaced.indexOf(" " + key + " ") !== -1 ? 2 + key.split(" ").length : 0;
    }
    const safe = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(^| )" + safe + "(s|es)?($| )").test(spaced) ? 1 : 0;
  }

  function answerFor(question) {
    const text = normalizeChat(question);
    if (!text) return CHAT_FALLBACK;

    let best = null;
    let bestScore = 0;

    CHAT_KB.forEach((entry) => {
      let score = 0;
      entry.keys.forEach((key) => {
        score += scoreKey(text, key);
      });
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    });

    if (!best || bestScore === 0) return CHAT_FALLBACK;
    return typeof best.a === "function" ? best.a() : best.a;
  }

  const chatContexts = [];
  let chatBusy = false;
  let chatTimer = null;

  function eachChat(fn) {
    chatContexts.forEach(fn);
  }

  function scrollChat(ctx) {
    ctx.body.scrollTop = ctx.body.scrollHeight;
  }

  function addChatMessage(ctx, who, text) {
    const row = document.createElement("div");
    row.className = "msg " + who;
    const bubble = document.createElement("span");
    bubble.className = "bubble";
    bubble.textContent = text;
    row.appendChild(bubble);
    ctx.body.appendChild(row);
    scrollChat(ctx);
    return row;
  }

  function askAcotec(question, source) {
    const q = String(question || "").trim();
    if (!q || chatBusy || !chatContexts.length) return;
    chatBusy = true;

    eachChat((ctx) => {
      addChatMessage(ctx, "user", q);
      if (ctx.input) ctx.input.value = "";
    });

    eachChat((ctx) => {
      const typing = document.createElement("div");
      typing.className = "msg bot";
      typing.innerHTML = '<span class="bubble"><span class="typing"><i></i><i></i><i></i></span></span>';
      ctx.body.appendChild(typing);
      ctx.typing = typing;
      scrollChat(ctx);
    });

    const delay = reduceMotion ? 120 : 520;
    chatTimer = setTimeout(() => {
      eachChat((ctx) => {
        if (ctx.typing) {
          ctx.typing.remove();
          ctx.typing = null;
        }
        addChatMessage(ctx, "bot", answerFor(q));
      });
      chatBusy = false;
      chatTimer = null;
      if (source && source.input && source.input.offsetParent !== null) {
        source.input.focus({ preventScroll: true });
      }
    }, delay);
  }

  function resetChats(source) {
    if (chatTimer) clearTimeout(chatTimer);
    chatTimer = null;
    chatBusy = false;
    eachChat((ctx) => {
      ctx.body.innerHTML = ctx.intro;
      ctx.typing = null;
      if (ctx.input) ctx.input.value = "";
      scrollChat(ctx);
    });
    if (source && source.input) source.input.focus({ preventScroll: true });
  }

  function createChat(body, form, input, reset, suggest) {
    if (!body) return null;
    const ctx = {
      body,
      form,
      input,
      reset,
      suggest,
      intro: body.innerHTML,
      typing: null,
    };

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        askAcotec(ctx.input ? ctx.input.value : "", ctx);
      });
    }

    if (suggest) {
      $$(".sgg", suggest).forEach((btn) => {
        btn.addEventListener("click", () => askAcotec(btn.dataset.q || btn.textContent, ctx));
      });
    }

    if (reset) reset.addEventListener("click", () => resetChats(ctx));

    chatContexts.push(ctx);
    return ctx;
  }

  const fabChat = createChat($("#fabChatBody"), $("#fabChatForm"), $("#fabChatInput"), $("#fabChatReset"), $("#fabChatSuggest"));

  /* Floating launcher */
  const acotecFloat = $("#acotecFloat");
  const acotecLaunch = $("#acotecLaunch");
  const acotecPop = $("#acotecPop");
  const acotecClose = $("#acotecClose");

  function openFabChat(focus) {
    if (!acotecFloat || !acotecPop || !fabChat) return;
    acotecFloat.classList.add("open");
    acotecPop.hidden = false;
    if (acotecLaunch) acotecLaunch.setAttribute("aria-expanded", "true");
    if (focus !== false) {
      setTimeout(() => {
        if (fabChat.input) fabChat.input.focus({ preventScroll: true });
      }, 70);
    }
  }

  function closeFabChat(returnFocus) {
    if (!acotecFloat || !acotecPop) return;
    acotecFloat.classList.remove("open");
    acotecPop.hidden = true;
    if (acotecLaunch) acotecLaunch.setAttribute("aria-expanded", "false");
    if (returnFocus !== false) {
      setTimeout(() => {
        if (acotecPop && !acotecPop.hidden) return;
        if (acotecLaunch) acotecLaunch.focus({ preventScroll: true });
      }, 260);
    }
  }

  if (acotecLaunch) {
    acotecLaunch.addEventListener("click", () => {
      if (acotecPop && !acotecPop.hidden) closeFabChat();
      else openFabChat();
    });
  }

  if (acotecClose) acotecClose.addEventListener("click", () => closeFabChat());

  if (acotecPop) {
    acotecPop.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeFabChat();
      }
    });
  }

  /* ------------------------------------------------------------
     Copy email + toast
     ------------------------------------------------------------ */  /* ------------------------------------------------------------
     Copy email + toast
     ------------------------------------------------------------ */
  const EMAIL = "akoladerokeeb77@gmail.com";

  function copyEmail() {
    const area = document.createElement("textarea");
    area.value = EMAIL;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }
    area.remove();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).catch(() => {});
    }

    toast(copied ? "Email copied: " + EMAIL : "Email: " + EMAIL);
  }

  ["#copyEmail", "#copyEmail2"].forEach((sel) => {
    const btn = $(sel);
    if (btn) btn.addEventListener("click", copyEmail);
  });

  /* ------------------------------------------------------------
     Command palette
     ------------------------------------------------------------ */
  const cmdDialog = $("#cmdDialog");
  const cmdInput = $("#cmdInput");
  const cmdList = $("#cmdList");
  const cmdOpen = $("#cmdOpen");
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  if (cmdOpen) {
    cmdOpen.textContent = isMac ? "⌘K" : "Ctrl K";
    cmdOpen.setAttribute("aria-keyshortcuts", isMac ? "Meta+K" : "Control+K");
  }

  function goTo(id) {
    const target = document.getElementById(id.replace("#", ""));
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  const COMMANDS = [
    { label: "Go to About", hint: "section", run: () => goTo("about") },
    { label: "Go to Systems lab", hint: "section", run: () => goTo("systems") },
    { label: "Open Proxy demo", hint: "lab", run: () => { goTo("systems"); selectTab($("#tab-proxy")); } },
    { label: "Open Automation demo", hint: "lab", run: () => { goTo("systems"); selectTab($("#tab-auto")); } },
    { label: "Open Wallet demo", hint: "lab", run: () => { goTo("systems"); selectTab($("#tab-wallet")); } },
    { label: "Open Linux demo", hint: "lab", run: () => { goTo("systems"); selectTab($("#tab-linux")); } },
    { label: "Go to Selected work", hint: "section", run: () => goTo("work") },
    { label: "Go to Career", hint: "section", run: () => goTo("career") },
    { label: "Go to Toolkit", hint: "section", run: () => goTo("skills") },
    { label: "Chat with Acotec", hint: "assistant", run: () => openFabChat() },
    { label: "Go to Contact", hint: "section", run: () => goTo("contact") },
    ...PROJECTS.map((project) => ({
      label: "Case file · " + project.title,
      hint: "case",
      run: () => openCase(project.id),
    })),
    { label: "Copy email address", hint: "action", run: copyEmail },
    { label: "Download résumé (PDF)", hint: "action", run: () => { window.location.href = "Akolade_Rokeeb_Afolabi_CV-1.pdf"; } },
    { label: "Open NairaEarn site", hint: "link", run: () => window.open("https://nairaearn.com.ng", "_blank", "noopener") },
  ];

  let cmdMatches = COMMANDS.slice();
  let cmdActive = 0;

  function renderCommands(query) {
    if (!cmdList) return;
    const q = String(query || "").trim().toLowerCase();
    cmdMatches = COMMANDS.filter((cmd) => {
      if (!q) return true;
      return (cmd.label + " " + cmd.hint).toLowerCase().indexOf(q) !== -1;
    });
    if (cmdActive >= cmdMatches.length) cmdActive = 0;
    cmdList.innerHTML = "";

    if (!cmdMatches.length) {
      const empty = document.createElement("p");
      empty.className = "cmd-empty";
      empty.textContent = "Nothing matches “" + query + "”.";
      cmdList.appendChild(empty);
      return;
    }

    cmdMatches.forEach((cmd, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-item" + (i === cmdActive ? " is-active" : "");
      btn.innerHTML = "<span></span><small></small>";
      btn.firstChild.textContent = cmd.label;
      btn.lastChild.textContent = cmd.hint;
      btn.addEventListener("mouseenter", () => {
        cmdActive = i;
        $$(".cmd-item", cmdList).forEach((el, j) => el.classList.toggle("is-active", j === i));
      });
      btn.addEventListener("click", () => runCommand(cmd));
      cmdList.appendChild(btn);
    });
  }

  function runCommand(cmd) {
    if (!cmd) return;
    if (cmdDialog) cmdDialog.close();
    setTimeout(cmd.run, 0);
  }

  function openPalette() {
    if (!cmdDialog) return;
    if (!cmdDialog.open) {
      cmdDialog.showModal();
      lockPage(true);
    }
    cmdActive = 0;
    if (cmdInput) {
      cmdInput.value = "";
      renderCommands("");
      setTimeout(() => cmdInput.focus(), 30);
    }
  }

  if (cmdOpen) cmdOpen.addEventListener("click", openPalette);

  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      cmdActive = 0;
      renderCommands(cmdInput.value);
    });
    cmdInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!cmdMatches.length) return;
        cmdActive = (cmdActive + (e.key === "ArrowDown" ? 1 : -1) + cmdMatches.length) % cmdMatches.length;
        $$(".cmd-item", cmdList).forEach((el, i) => {
          el.classList.toggle("is-active", i === cmdActive);
          if (i === cmdActive) el.scrollIntoView({ block: "nearest" });
        });
      }
      if (e.key === "Enter") {
        e.preventDefault();
        runCommand(cmdMatches[cmdActive]);
      }
    });
  }

  if (cmdDialog) {
    cmdDialog.addEventListener("click", (e) => {
      if (e.target === cmdDialog) cmdDialog.close();
    });
    cmdDialog.addEventListener("close", () => {
      if (!document.querySelector("dialog[open]")) lockPage(false);
      if (cmdInput) cmdInput.value = "";
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) cmdDialog.close();
      else openPalette();
    }
  });

  /* ------------------------------------------------------------
     Live clocks
     ------------------------------------------------------------ */
  const clockEls = $$("[data-clock]");
  const clockBars = $$("[data-clock-bar]");
  const clockStates = $$("[data-clock-state]");

  function zoneParts(timeZone) {
    const opts = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: timeZone === "local" ? undefined : timeZone,
    };
    const base = { hour: "2-digit", minute: "2-digit", hour12: false };
    if (timeZone !== "local") base.timeZone = timeZone;

    const now = new Date();
    const display = new Intl.DateTimeFormat("en-GB", base).format(now);
    const parts = new Intl.DateTimeFormat("en-GB", opts).formatToParts(now);
    let h = 0;
    let m = 0;
    let s = 0;
    parts.forEach((part) => {
      if (part.type === "hour") h = parseInt(part.value, 10) % 24;
      if (part.type === "minute") m = parseInt(part.value, 10);
      if (part.type === "second") s = parseInt(part.value, 10);
    });
    return { display, hour: h, minute: m, second: s, fraction: (h * 3600 + m * 60 + s) / 86400 };
  }

  function updateClocks() {
    if (!clockEls.length) return;

    clockEls.forEach((el) => {
      const tz = el.dataset.clock;
      const parts = zoneParts(tz);
      el.textContent = parts.display;
    });

    clockBars.forEach((bar) => {
      const parts = zoneParts(bar.dataset.clockBar);
      bar.style.setProperty("--p", (parts.fraction * 100).toFixed(2) + "%");
    });

    clockStates.forEach((el) => {
      const tz = el.dataset.clockState;
      const parts = zoneParts(tz);
      if (tz === "Africa/Lagos") {
        el.textContent = parts.hour >= 9 && parts.hour < 18 ? "working hours" : "off the clock";
      } else if (tz === "local") {
        el.textContent = parts.hour >= 8 && parts.hour < 20 ? "awake, probably" : "async friendly";
      } else {
        el.textContent = parts.hour >= 9 && parts.hour < 17 ? "overlap window" : "always shipping";
      }
    });
  }

  const yourZone = $("#yourZone");
  if (yourZone) {
    try {
      const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (zone) yourZone.textContent = zone.replace(/_/g, " ");
    } catch (err) {
      yourZone.textContent = "your timezone";
    }
  }

  updateClocks();
  setInterval(updateClocks, 1000);

  /* Footer year */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

})();
