/* ==========================================================================
   CRUST & CRUMB – ARTISAN BAKERY
   Clean, dependency-free Vanilla JavaScript interactions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Sticky Header State & Back-to-Top Visibility
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const updateScrollUI = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 40);
    }

    if (backToTopBtn) {
      const shouldShow = scrollY > 420;
      if (shouldShow) {
        backToTopBtn.hidden = false;
        requestAnimationFrame(() => backToTopBtn.classList.add("visible"));
      } else {
        backToTopBtn.classList.remove("visible");
        setTimeout(() => {
          if (window.scrollY <= 420) backToTopBtn.hidden = true;
        }, 300);
      }
    }

    // Highlight active navigation link based on scroll position
    const scrollMarker = scrollY + 140;
    let activeId = "home";
    for (const section of sections) {
      if (section.offsetTop <= scrollMarker) {
        activeId = section.id;
      }
    }
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isMatch);
    });
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileBackdrop = document.getElementById("mobile-backdrop");
  const mobileClose = document.getElementById("mobile-close");
  const mobileLinks = Array.from(
    document.querySelectorAll(".mobile-nav-link, .mobile-order-btn")
  );

  let isMenuOpen = false;

  const openMobileMenu = () => {
    if (!mobileMenu || !mobileBackdrop || !menuToggle) return;
    isMenuOpen = true;
    mobileMenu.hidden = false;
    mobileBackdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");

    requestAnimationFrame(() => {
      mobileMenu.classList.add("open");
      mobileBackdrop.classList.add("open");
      mobileClose?.focus();
    });
  };

  const closeMobileMenu = () => {
    if (!mobileMenu || !mobileBackdrop || !menuToggle || !isMenuOpen) return;
    isMenuOpen = false;
    mobileMenu.classList.remove("open");
    mobileBackdrop.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");

    setTimeout(() => {
      if (!isMenuOpen) {
        mobileMenu.hidden = true;
        mobileBackdrop.hidden = true;
      }
    }, 340);
  };

  menuToggle?.addEventListener("click", () => {
    if (isMenuOpen) closeMobileMenu();
    else openMobileMenu();
  });

  mobileClose?.addEventListener("click", closeMobileMenu);
  mobileBackdrop?.addEventListener("click", closeMobileMenu);
  mobileLinks.forEach((link) => link.addEventListener("click", closeMobileMenu));

  // Automatically close drawer if resized to desktop width
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && isMenuOpen) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     3. Smooth Scrolling for In-Page Anchor Links + Inquiry Prefill
     ------------------------------------------------------------------------ */
  const topicSelect = document.getElementById("contact-topic");
  const nameInput = document.getElementById("contact-name");

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();

      // If link specifies a prefill topic (e.g. "Order Now" or Specialty "Inquire"), set select value
      const prefill = anchor.getAttribute("data-prefill");
      if (prefill && topicSelect) {
        const optionExists = Array.from(topicSelect.options).some(
          (opt) => opt.value === prefill
        );
        if (optionExists) topicSelect.value = prefill;
      }

      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });

      if (prefill && nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 650);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Gallery Filtering & Accessible Lightbox Modal
     ------------------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxBackdrop = lightbox?.querySelector("[data-close-lightbox]");

  let activeLightboxTriggers = [];
  let currentIndex = 0;
  let lastFocusedEl = null;

  const getVisibleTriggers = () =>
    galleryItems
      .filter((item) => !item.classList.contains("is-hidden"))
      .map((item) => item.querySelector(".gallery-trigger"))
      .filter(Boolean);

  const renderLightboxSlide = (index) => {
    if (!activeLightboxTriggers.length || !lightboxImg) return;
    currentIndex = (index + activeLightboxTriggers.length) % activeLightboxTriggers.length;
    const trigger = activeLightboxTriggers[currentIndex];
    const src = trigger.getAttribute("data-src") || "";
    const caption = trigger.getAttribute("data-caption") || "";
    const category = trigger.getAttribute("data-category-label") || "";
    const imgEl = trigger.querySelector("img");

    lightboxImg.src = src;
    lightboxImg.alt = imgEl ? imgEl.alt : caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCategory) lightboxCategory.textContent = category;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentIndex + 1} / ${activeLightboxTriggers.length}`;
    }
  };

  const openLightbox = (trigger) => {
    if (!lightbox) return;
    activeLightboxTriggers = getVisibleTriggers();
    const startIdx = activeLightboxTriggers.indexOf(trigger);
    lastFocusedEl = document.activeElement;

    renderLightboxSlide(startIdx >= 0 ? startIdx : 0);
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => {
      lightbox.classList.add("open");
      lightboxClose?.focus();
    });
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove("open");
    document.body.classList.remove("no-scroll");

    setTimeout(() => {
      lightbox.hidden = true;
      if (lightboxImg) lightboxImg.src = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }, 260);
  };

  // Wire gallery category filters
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle("active", isCurrent);
        other.setAttribute("aria-selected", String(isCurrent));
      });

      galleryItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        const matches = selected === "all" || category === selected;
        item.classList.toggle("is-hidden", !matches);
        if (matches) {
          item.classList.add("is-visible");
        }
      });
    });
  });

  // Wire click events for gallery thumbnails
  galleryItems.forEach((item) => {
    const trigger = item.querySelector(".gallery-trigger");
    trigger?.addEventListener("click", () => openLightbox(trigger));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxBackdrop?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => renderLightboxSlide(currentIndex - 1));
  lightboxNext?.addEventListener("click", () => renderLightboxSlide(currentIndex + 1));

  // Touch swipe support inside lightbox for mobile devices
  let touchStartX = 0;
  lightbox?.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0]?.screenX || 0;
    },
    { passive: true }
  );

  lightbox?.addEventListener(
    "touchend",
    (e) => {
      const touchEndX = e.changedTouches[0]?.screenX || 0;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 50 && lightbox && !lightbox.hidden) {
        if (diff > 0) renderLightboxSlide(currentIndex - 1);
        else renderLightboxSlide(currentIndex + 1);
      }
    },
    { passive: true }
  );

  // Global keyboard shortcuts (Escape, ArrowLeft, ArrowRight)
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (isMenuOpen) closeMobileMenu();
    } else if (lightbox && !lightbox.hidden) {
      if (event.key === "ArrowLeft") renderLightboxSlide(currentIndex - 1);
      else if (event.key === "ArrowRight") renderLightboxSlide(currentIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     5. Contact Form Validation (Honest Demo Mode)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const formFeedback = document.getElementById("form-feedback");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorEl, message) => {
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
  };

  const validateName = () => {
    const val = (nameInput?.value || "").trim();
    if (!val) {
      setFieldError(nameInput, nameError, "Please enter your name.");
      return false;
    }
    if (val.length < 2) {
      setFieldError(nameInput, nameError, "Please enter at least 2 characters.");
      return false;
    }
    setFieldError(nameInput, nameError, "");
    return true;
  };

  const validateEmail = () => {
    const val = (emailInput?.value || "").trim();
    if (!val) {
      setFieldError(emailInput, emailError, "Please enter your email address.");
      return false;
    }
    if (!emailPattern.test(val)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      return false;
    }
    setFieldError(emailInput, emailError, "");
    return true;
  };

  const validateMessage = () => {
    const val = (messageInput?.value || "").trim();
    if (!val) {
      setFieldError(messageInput, messageError, "Please enter a short message.");
      return false;
    }
    if (val.length < 10) {
      setFieldError(
        messageInput,
        messageError,
        "Please include at least 10 characters so we can assist you."
      );
      return false;
    }
    setFieldError(messageInput, messageError, "");
    return true;
  };

  nameInput?.addEventListener("input", () => {
    if (nameInput.getAttribute("aria-invalid") === "true") validateName();
  });
  emailInput?.addEventListener("input", () => {
    if (emailInput.getAttribute("aria-invalid") === "true") validateEmail();
  });
  messageInput?.addEventListener("input", () => {
    if (messageInput.getAttribute("aria-invalid") === "true") validateMessage();
  });

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formFeedback) formFeedback.hidden = true;

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid) {
      nameInput?.focus();
      return;
    }
    if (!isEmailValid) {
      emailInput?.focus();
      return;
    }
    if (!isMessageValid) {
      messageInput?.focus();
      return;
    }

    const visitorName = (nameInput?.value || "").trim();
    const chosenTopic = topicSelect?.value || "General Order Inquiry";

    if (formFeedback) {
      formFeedback.innerHTML =
        `<strong>Thank you, ${escapeHtml(visitorName)}!</strong> Your inquiry for ` +
        `<em>${escapeHtml(chosenTopic)}</em> passed validation.<br />` +
        `Please note: this is a demonstration website and does not send emails without a connected backend or form service. ` +
        `To reach the bakery directly, please use the WhatsApp button.`;
      formFeedback.hidden = false;
    }

    contactForm.reset();
  });

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Apply gentle stagger delays within grid containers
  document
    .querySelectorAll(".specialties-grid, .benefits-grid, .gallery-grid, .reviews-grid")
    .forEach((grid) => {
      Array.from(grid.querySelectorAll(".reveal")).forEach((child, idx) => {
        const delay = (idx % 4) * 80;
        child.style.setProperty("--reveal-delay", `${delay}ms`);
      });
    });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Dynamic Footer Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
