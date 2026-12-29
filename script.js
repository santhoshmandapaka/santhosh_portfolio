/* =========================================
   PORTFOLIO INTERACTIVITY (VANILLA JS)
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------
     1. Profile Image Fallback Handler
     --------------------------------------- */
  const profileImg = document.getElementById("profile-img");
  if (profileImg) {
    const profileRing = profileImg.closest(".profile-ring");
    profileImg.addEventListener("error", () => {
      profileRing.classList.add("show-fallback");
    });
    // Handle case where image already failed before listener attached
    if (profileImg.complete && profileImg.naturalWidth === 0) {
      profileRing.classList.add("show-fallback");
    }
  }

  /* ---------------------------------------
     2. Mobile Hamburger Menu Toggle
     --------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------------------------------
     3. Typing Animation in Hero Section
     --------------------------------------- */
  const typingElement = document.getElementById("typing-text");
  const roles = [
    "Java Developer",
    "Full Stack Developer",
    "Software Engineer"
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingElement) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 55 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1600; // Pause when full word is displayed
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(typeEffect, delay);
  }
  typeEffect();

  /* ---------------------------------------
     4. Header Scroll Shadow, Active Nav Highlight & Back-to-Top
     --------------------------------------- */
  const header = document.getElementById("header");
  const sections = document.querySelectorAll("section[id]");
  const backToTopBtn = document.getElementById("back-to-top");

  function handleScroll() {
    const scrollY = window.scrollY;

    // Header border
    if (header) {
      header.classList.toggle("scrolled", scrollY > 40);
    }

    // Back to top button visibility
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("show", scrollY > 450);
    }

    // Active navigation link highlighting
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
        });
      }
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------------------------------
     5. Scroll Reveal Animation (IntersectionObserver)
     --------------------------------------- */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  /* ---------------------------------------
     6. Dark / Light Theme Toggle with Persistence
     --------------------------------------- */
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  /* ---------------------------------------
     7. Contact Form Validation (No Backend Connected)
     --------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      const nameError = document.getElementById("name-error");
      const emailError = document.getElementById("email-error");
      const subjectError = document.getElementById("subject-error");
      const messageError = document.getElementById("message-error");

      // Clear previous messages
      nameError.textContent = "";
      emailError.textContent = "";
      subjectError.textContent = "";
      messageError.textContent = "";
      formStatus.textContent = "";
      formStatus.className = "form-status";

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        nameError.textContent = "Please enter your name (at least 2 characters).";
        isValid = false;
      }

      if (!emailRegex.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (subject.length < 3) {
        subjectError.textContent = "Please enter a subject.";
        isValid = false;
      }

      if (message.length < 10) {
        messageError.textContent = "Please enter a message (at least 10 characters).";
        isValid = false;
      }

      if (isValid) {
        // Transparent notice: no backend or email service is connected
        formStatus.classList.add("notice");
        formStatus.innerHTML =
          'Form validated! Because this static GitHub Pages site has no backend connected yet, please email me directly at <a href="mailto:santhoshmandapaka999@gmail.com" style="text-decoration: underline;">santhoshmandapaka999@gmail.com</a>.';
      }
    });
  }

  /* ---------------------------------------
     8. Dynamic Copyright Year
     --------------------------------------- */
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
/* ---------------------------------------
     9. Certificate Preview Modal & File Check
     --------------------------------------- */
  const certModal = document.getElementById("cert-modal");
  const certBackdrop = document.getElementById("cert-modal-backdrop");
  const certCloseBtn = document.getElementById("cert-modal-close");
  const certFrame = document.getElementById("cert-modal-frame");
  const certTitle = document.getElementById("cert-modal-title");
  const certModalDownload = document.getElementById("cert-modal-download");

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
    if (certFrame) certFrame.src = "";
  }

  document.querySelectorAll(".cert-preview-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-cert-src");
      const title = btn.getAttribute("data-cert-title") || "Certificate Preview";
      const downloadLink = btn.closest(".cert-card")?.querySelector(".cert-download-btn");

      if (!certModal || !certFrame || !src) return;
      certTitle.textContent = title;
      certFrame.src = src;

      if (certModalDownload && downloadLink) {
        certModalDownload.href = src;
        certModalDownload.setAttribute("download", downloadLink.getAttribute("download") || "certificate.pdf");
      }

      certModal.classList.add("open");
      certModal.setAttribute("aria-hidden", "false");
    });
  });

  if (certBackdrop) certBackdrop.addEventListener("click", closeCertModal);
  if (certCloseBtn) certCloseBtn.addEventListener("click", closeCertModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && certModal?.classList.contains("open")) {
      closeCertModal();
    }
  });
