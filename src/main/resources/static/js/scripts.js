/*!
 * Start Bootstrap - Freelancer v7.0.7 (https://startbootstrap.com/theme/freelancer)
 * Copyright 2013-2023 Start Bootstrap
 * Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-freelancer/blob/master/LICENSE)
 */

// Navbar and navigation scripts
window.addEventListener("DOMContentLoaded", () => {
  // Navbar shrink function
  const navbarShrink = () => {
    const navbarCollapsible = document.querySelector("#mainNav");

    if (!navbarCollapsible) return;

    navbarCollapsible.classList.toggle("navbar-shrink", window.scrollY !== 0);
  };

  // Initialize navbar shrink
  navbarShrink();

  // Shrink navbar on scroll
  document.addEventListener("scroll", navbarShrink);

  // Initialize Bootstrap ScrollSpy
  const mainNav = document.querySelector("#mainNav");

  if (mainNav) {
    new bootstrap.ScrollSpy(document.body, {
      target: "#mainNav",
      rootMargin: "0px 0px -40%",
    });
  }

  // Collapse responsive navbar after clicking a navigation link
  const navbarToggler = document.querySelector(".navbar-toggler");

  if (navbarToggler) {
    document
      .querySelectorAll("#navbarResponsive .nav-link")
      .forEach((navLink) => {
        navLink.addEventListener("click", () => {
          if (window.getComputedStyle(navbarToggler).display !== "none") {
            navbarToggler.click();
          }
        });
      });
  }
});
