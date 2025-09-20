// ===== Menú hamburguesa =====
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (toggle) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    toggle.setAttribute('aria-expanded', navLinks.classList.contains('active'));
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

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Quitar "active"
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-category");

      projects.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "block";
          setTimeout(() => card.classList.add("fade-in"), 100);
        } else {
          card.style.display = "none";
          card.classList.remove("fade-in");
        }
      });
    });
  });
});

// ===== RESPONSIVE: recalcular al cambiar tamaño =====
window.addEventListener("resize", () => {
  const activeBtn = document.querySelector(".filter-btn.active");
  if (activeBtn) {
    activeBtn.click(); // re-ejecuta el filtro en mobile
  }
});
