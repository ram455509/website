(() => {
  const navbar = document.querySelector(".navbar");
  const toggleBtn = document.querySelector(".nav-toggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (navbar) {
    const syncScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 16);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
  }

  if (toggleBtn && mobileMenu) {
    const setOpen = (open) => {
      mobileMenu.classList.toggle("is-open", open);
      toggleBtn.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      mobileMenu.setAttribute("aria-hidden", String(!open));
    };

    toggleBtn.addEventListener("click", () => {
      setOpen(!mobileMenu.classList.contains("is-open"));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && mobileMenu.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }
})();
