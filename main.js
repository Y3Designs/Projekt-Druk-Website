/* ==========================================================================
   Projekt-Druk
   Header state, scroll reveals, back to top, current year.
   ========================================================================== */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReduced = () => reduceMotion.matches;

  const header = document.querySelector(".site-header");
  const toTop = document.querySelector(".to-top");
  let scrollQueued = false;

  const onScroll = () => {
    scrollQueued = false;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    if (toTop) toTop.classList.toggle("is-visible", window.scrollY > 500);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (scrollQueued) return;
      scrollQueued = true;
      window.requestAnimationFrame(onScroll);
    },
    { passive: true }
  );
  onScroll();

  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: isReduced() ? "auto" : "smooth" });
  });

  const revealTargets = document.querySelectorAll("[data-reveal]");

  document.querySelectorAll(".feature-card").forEach((el, index) => {
    el.style.setProperty("--i", String(index));
  });

  if (!("IntersectionObserver" in window) || isReduced()) {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
