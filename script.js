/* ============================================================
   TEMPLATE PORTOFOLIO — INTERAKTIVITAS
   Menu mobile, navigasi aktif, animasi reveal, statistik & skill bar
   ============================================================ */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Tahun otomatis di footer --- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --- Menu mobile --- */
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .nav-cta"));
  const sectionNavLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    menu.classList.toggle("is-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
  }

  /* --- Animasi angka statistik --- */
  function animateCount(el) {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || "";
    if (reducedMotion) {
      el.textContent = target.toLocaleString("id-ID") + suffix;
      return;
    }
    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString("id-ID") + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* --- Isi panjang progress bar keahlian --- */
  function fillSkills(scope) {
    scope.querySelectorAll(".skill").forEach((skill) => {
      const fill = skill.querySelector(".skill-fill");
      if (fill) fill.style.width = (Number(skill.dataset.level) || 0) + "%";
    });
  }

  /* --- Reveal saat elemen masuk viewport --- */
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reducedMotion) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll(".stat-number").forEach(animateCount);
    fillSkills(document);
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        entry.target.querySelectorAll(".stat-number").forEach(animateCount);
        fillSkills(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* --- Tandai link navigasi aktif sesuai section --- */
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const navByHref = new Map(sectionNavLinks.map((link) => [link.getAttribute("href"), link]));
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionNavLinks.forEach((link) => link.classList.remove("active"));
        const active = navByHref.get("#" + entry.target.id);
        if (active) active.classList.add("active");
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
