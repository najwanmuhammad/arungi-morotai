document.addEventListener("DOMContentLoaded", async () => {
  /* ========== LOAD SECTIONS ========== */
  const sections = [
    "sections/navbar.html",
    "sections/hero.html",
    "sections/theme.html",
    "sections/about.html",
    "sections/why.html",
    "sections/alliances.html",
    "sections/sponsors.html",
    "sections/expedition.html",
    "sections/proker.html",
    "sections/contact.html",
    "sections/footer.html",
  ];
  const app = document.getElementById("app");
  const fragments = await Promise.all(
    sections.map((s) => fetch(s).then((r) => r.text())),
  );
  app.innerHTML = fragments.join("\n");
  initAll();
});

function initAll() {
  /* ========== PRELOADER ========== */
  const preloader = document.getElementById("preloader");
  const hidePreloader = () =>
    setTimeout(() => preloader && preloader.classList.add("hidden"), 500);
  if (document.readyState === "complete") hidePreloader();
  else window.addEventListener("load", hidePreloader);

  /* ========== DOT NAV — active section tracking ========== */
  const dotBtns = document.querySelectorAll(".dot-btn");
  const mobileNavCurrent = document.getElementById("mobileNavCurrent");
  const sectionEls = document.querySelectorAll("section[id]");
  const mobileLinks = document.querySelectorAll(".mobile-nav-links a");

  function updateActiveSection() {
    let currentId = "hero";
    sectionEls.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 300) currentId = sec.id;
    });
    dotBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === currentId);
    });
    mobileLinks.forEach((link) => {
      const href = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", href === currentId);
    });
    const activeBtn = document.querySelector(
      `.dot-btn[data-section="${currentId}"]`,
    );
    if (activeBtn && mobileNavCurrent) {
      mobileNavCurrent.textContent =
        activeBtn.querySelector(".dot-label").textContent;
    }
  }
  window.addEventListener("scroll", updateActiveSection);
  updateActiveSection();

  /* Dot nav click to scroll */
  dotBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.section);
      if (target)
        window.scrollTo({ top: target.offsetTop - 60, behavior: "smooth" });
    });
  });

  /* ========== MOBILE NAV TOGGLE ========== */
  const mobileNavPill = document.getElementById("mobileNavPill");
  const mobileNavToggle = document.getElementById("mobileNavToggle");
  if (mobileNavToggle && mobileNavPill) {
    mobileNavToggle.addEventListener("click", () => {
      mobileNavPill.classList.toggle("expanded");
    });
  }
  mobileLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      mobileNavPill && mobileNavPill.classList.remove("expanded");
      const target = document.querySelector(link.getAttribute("href"));
      if (target)
        window.scrollTo({ top: target.offsetTop - 60, behavior: "smooth" });
    });
  });

  /* ========== SCROLL REVEAL ========== */
  const revealEls = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right",
  );
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 60);
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
  );
  revealEls.forEach((el) => revealObs.observe(el));

  /* ========== PARALLAX ========== */
  const heroBg = document.querySelector(".hero-bg");
  window.addEventListener("scroll", () => {
    if (heroBg)
      heroBg.style.transform = `scale(1.1) translateY(${window.scrollY * 0.25}px)`;
  });

  /* ========== PROKER TABS ========== */
  const tabs = document.querySelectorAll(".proker-tab");
  const panels = document.querySelectorAll(".proker-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add("active");
    });
  });

  /* ========== SMOOTH SCROLL ANCHORS ========== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const t = document.querySelector(this.getAttribute("href"));
      if (t) window.scrollTo({ top: t.offsetTop - 60, behavior: "smooth" });
    });
  });

  /* ========== COUNTER ANIMATION ========== */
  const counters = document.querySelectorAll(".stat-num");
  const counterObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          let current = 0;
          const inc = Math.ceil(target / 50);
          const timer = setInterval(() => {
            current += inc;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = current + suffix;
          }, 30);
          counterObs.unobserve(el);
        }
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((c) => counterObs.observe(c));

  /* ========== MICRO-INTERACTIONS ========== */
  document
    .querySelectorAll(".btn, .btn-secondary, .btn-proposal, .proker-tab")
    .forEach((btn) => {
      btn.addEventListener(
        "mousedown",
        () => (btn.style.transform = "scale(0.96)"),
      );
      btn.addEventListener("mouseup", () => (btn.style.transform = ""));
      btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
    });
}
