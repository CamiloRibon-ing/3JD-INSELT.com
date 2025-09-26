// ===== Menú hamburguesa =====
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.textContent = isOpen ? "✖" : "☰"; // cambia ícono
  });

  // cerrar menú al pulsar un link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = "☰"; // vuelve a hamburguesa
    });
  });

  // si cambia el tamaño a escritorio, reinicia el menú
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      navLinks.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = "☰";
    }
  });
}

// ===== PRELOADER =====
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.classList.add("hide");
  }
});

// ===== ANIMACIÓN SCROLL =====
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".fade-section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // evitar re-cargar
        }
      });
    },
    { threshold: 0.2 }
  );

  sections.forEach((section) => observer.observe(section));
});


// ===== FILTRO DE PROYECTOS =====
document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project-card");

  function filterProjects(category) {
    projects.forEach((card) => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
        requestAnimationFrame(() => {
          card.classList.add("fade-in"); // solo animación, no bloqueo
        });
      } else {
        card.style.display = "none";
        card.classList.remove("fade-in");
      }
    });
  }

  // click en botones
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filterProjects(btn.getAttribute("data-category"));
    });
  });

  // 🚀 cargar todos los proyectos inmediatamente
  filterProjects("all");
});


// ===== RESPONSIVE: recalcular al cambiar tamaño =====
window.addEventListener("resize", () => {
  const activeBtn = document.querySelector(".filter-btn.active");
  if (activeBtn) {
    activeBtn.click(); // re-ejecuta el filtro en mobile
  }
});
