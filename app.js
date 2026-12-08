(() => {
  const navbar = document.querySelector(".navbar");
  const toggleBtn = document.querySelector(".nav-toggle");
  const mobileMenu = document.getElementById("mobileMenu");

  // Navbar scroll elevation
  if (navbar) {
    const syncScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 16);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
  }

  // Mobile navigation drawer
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
      if (window.innerWidth > 960 && mobileMenu.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  // Initialize Lucide icons if loaded
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  // Initialize Lenis smooth scrolling
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  // Smooth anchor scrolling with fixed navbar offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -88 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Subtle GSAP + ScrollTrigger entrance polish for subpage cards & CTA
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    if (lenis) {
      lenis.on("scroll", window.ScrollTrigger.update);
    }

    const animateGroups = [
      ".cta-card",
      ".faq-item",
      ".why-card",
      ".agent-card",
      ".process-step",
      ".stat-card",
    ];

    animateGroups.forEach((selector) => {
      const els = document.querySelectorAll(selector);
      if (!els.length) return;
      window.gsap.from(els, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: els[0],
          start: "top 90%",
          once: true,
        },
      });
    });
  }
})();
