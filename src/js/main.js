/**
 * ICTERUS - Módulo secundario / utilidades
 * Autor: José Rodríguez
 */

// Utilidad para transiciones suaves en navegación interna
document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href && (href === currentPath || (currentPath.endsWith(href) && href !== "/"))) {
      link.classList.add("active");
    }
  });
});
