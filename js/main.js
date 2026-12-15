document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
     1. MENÚ HAMBURGUESA RESPONSIVE
     ========================================= */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("open");
      navLinks.classList.toggle("active");
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("open");
        navLinks.classList.remove("active");
      });
    });
  }

  /* =========================================
     2. ANIMACIÓN SCROLL REVEAL
     ========================================= */
  const cards = document.querySelectorAll(".card");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  cards.forEach((card) => revealObserver.observe(card));

  /* =========================================
     3. SCROLL SPY (Resaltar sección activa)
     ========================================= */
  const sections = document.querySelectorAll("section[id], header[id]");

  const highlightNav = () => {
    const scrollY = window.scrollY;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 130;
      const sectionId = section.getAttribute("id");
      const correspondingLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

      if (correspondingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          correspondingLink.classList.add("active");
        } else {
          correspondingLink.classList.remove("active");
        }
      }
    });
  };

  window.addEventListener("scroll", highlightNav);

  /* =========================================
     4. SISTEMA DE FILTROS (Stack y Proyectos)
     ========================================= */
  const initFilter = (filterBarId, itemSelector) => {
    const filterBar = document.getElementById(filterBarId);
    if (!filterBar) return;

    const buttons = filterBar.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(itemSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filterValue = btn.getAttribute("data-filter");

        items.forEach((item) => {
          const categories = item.getAttribute("data-category").split(" ");
          
          if (filterValue === "all" || categories.includes(filterValue)) {
            item.classList.remove("hidden-item");
          } else {
            item.classList.add("hidden-item");
          }
        });
      });
    });
  };

  initFilter("stack-filters", ".stack-item");
  initFilter("project-filters", ".project-card");

  /* =========================================
     5. COPIAR EMAIL AL PORTAPAPELES + TOAST
     ========================================= */
  const emailBtn = document.querySelector('a[href^="mailto:"]');

  if (emailBtn) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.textContent = "✓ Correo copiado al portapapeles";
      document.body.appendChild(toast);
    }

    emailBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const email = emailBtn.getAttribute("href").replace("mailto:", "");

      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => {
          toast.classList.add("show");
          setTimeout(() => {
            toast.classList.remove("show");
          }, 3000);
        });
      }
    });
  }

  /* =========================================
     6. EFECTO DE CURSOR PERSONALIZADO
     (solo en dispositivos con mouse)
     ========================================= */
  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hasMouse && !reduceMotion) {
    const glow = document.createElement("div");
    const ring = document.createElement("div");
    const dot = document.createElement("div");
    glow.className = "cursor-glow";
    ring.className = "cursor-ring";
    dot.className = "cursor-dot";
    document.body.append(glow, ring, dot);
    document.body.classList.add("custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      document.body.classList.add("cursor-visible");
    });

    document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-visible"));
    document.addEventListener("mousedown", () => document.body.classList.add("cursor-down"));
    document.addEventListener("mouseup", () => document.body.classList.remove("cursor-down"));

    // Agrandar el anillo al pasar sobre elementos interactivos
    const interactive = "a, button, .filter-btn, .card, input, textarea, select, label";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactive)) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactive)) document.body.classList.remove("cursor-hover");
    });

    // El anillo y el brillo siguen al puntero con retardo (interpolación)
    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      glow.style.transform = `translate(${glowX}px, ${glowY}px)`;
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }
});