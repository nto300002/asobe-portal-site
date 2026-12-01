(() => {
  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const railDots = Array.from(document.querySelectorAll("[data-rail]"));
  const sections = Array.from(document.querySelectorAll("[data-section]"));

  const supportsScrollDriven =
    typeof CSS !== "undefined" &&
    CSS.supports("animation-timeline: scroll()") &&
    CSS.supports("animation-timeline: view()");

  if (!supportsScrollDriven) {
    root.dataset.scrollFallback = "true";

    let ticking = false;
    const syncScrollVar = () => {
      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      root.style.setProperty("--scroll", progress.toFixed(4));
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 40);
      }
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(syncScrollVar);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", syncScrollVar, { passive: true });
    syncScrollVar();

    const revealItems = document.querySelectorAll(".reveal-item");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
      );
      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  }

  // Highlight active category in top nav & right scene rail
  const setActive = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === id);
    });
    railDots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.rail === id);
    });
  };

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.dataset.section);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
