/* ============================================================
   AURELIA — interactive behaviour
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ---------- Current year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header on scroll + back to top + active nav ---------- */
  const header = $("#header");
  const backToTop = $("#backToTop");
  const navLinks = $$(".nav-link");

  const handleScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    backToTop.classList.toggle("visible", y > 700);

    let current = "home";
    $$("section[id]").forEach((section) => {
      if (y + window.innerHeight * 0.35 >= section.offsetTop) current = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Mobile menu ---------- */
  const menuToggle = $("#menuToggle");
  const nav = $("#nav");

  const closeMenu = () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  });

  $$(".nav a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });

  /* ---------- Scroll reveal + animated stat counters ---------- */
  const revealElements = $$(".reveal");
  const statElements = $$("[data-count]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const checkReveals = () => {
    const viewportBottom = window.innerHeight - 30;
    revealElements.forEach((el) => {
      if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < viewportBottom) {
        el.classList.add("is-visible");
      }
    });
    statElements.forEach((el) => {
      if (!el.dataset.animated && el.getBoundingClientRect().top < window.innerHeight) {
        el.dataset.animated = "true";
        runCounter(el);
      }
    });
  };

  window.addEventListener("scroll", checkReveals, { passive: true });
  window.addEventListener("resize", checkReveals, { passive: true });
  window.addEventListener("load", checkReveals);
  checkReveals();

  /* ---------- Testimonial slider ---------- */
  const slides = $$(".slide");
  const dotsWrap = $("#sliderDots");
  let activeSlide = 0;
  let sliderTimer;

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "slider-dot" + (index === 0 ? " active" : "");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show review ${index + 1}`);
    dot.addEventListener("click", () => { showSlide(index); resetTimer(); });
    dotsWrap.appendChild(dot);
  });
  const dots = $$(".slider-dot", dotsWrap);

  const showSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlide));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === activeSlide));
  };
  const resetTimer = () => {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => showSlide(activeSlide + 1), 6500);
  };

  $("#prevSlide").addEventListener("click", () => { showSlide(activeSlide - 1); resetTimer(); });
  $("#nextSlide").addEventListener("click", () => { showSlide(activeSlide + 1); resetTimer(); });

  const slider = $("#slider");
  slider.addEventListener("mouseenter", () => clearInterval(sliderTimer));
  slider.addEventListener("mouseleave", resetTimer);
  resetTimer();

  /* ---------- Gallery lightbox ---------- */
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const lightboxCaption = $("#lightboxCaption");

  const openLightbox = (item) => {
    lightboxImg.src = item.dataset.full;
    lightboxImg.alt = item.querySelector("img").alt;
    lightboxCaption.textContent = item.dataset.caption || "";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    $("#lightboxClose").focus();
  };
  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
  };

  $$(".gallery-item").forEach((item) => item.addEventListener("click", () => openLightbox(item)));
  $("#lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      closeMenu();
    }
  });

  /* ---------- Booking form ---------- */
  const form = $("#bookingForm");
  const success = $("#bookingSuccess");
  const dateInput = $("#date");

  const today = new Date();
  const localISO = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = localISO;

  const rules = {
    name: (v) => v.trim().length >= 2 || "Please enter your full name.",
    phone: (v) => v.replace(/\D/g, "").length >= 7 || "Please enter a valid phone number.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address.",
    service: (v) => v !== "" || "Please choose a service.",
    date: (v) => (v !== "" && v >= localISO) || "Please choose a future date.",
    time: (v) => v !== "" || "Please choose a time.",
  };

  const validateField = (field) => {
    const error = rules[field.name](field.value);
    const group = field.closest(".form-group");
    const errorEl = $("#" + field.id + "Error");
    group.classList.toggle("invalid", error !== true);
    if (errorEl) errorEl.textContent = error === true ? "" : error;
    return error === true;
  };

  Object.keys(rules).forEach((name) => {
    const field = form.elements[name];
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".form-group").classList.contains("invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = Object.keys(rules).map((name) => form.elements[name]);
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      const firstInvalid = fields.find((field) => field.closest(".form-group").classList.contains("invalid"));
      firstInvalid.focus();
      return;
    }

    $("#successName").textContent = form.elements.name.value.trim().split(" ")[0];
    $("#successSummary").textContent = `${form.elements.service.value} · ${form.elements.date.value} at ${form.elements.time.value}`;
    form.hidden = true;
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  $("#anotherBooking").addEventListener("click", () => {
    form.reset();
    $$(".form-group", form).forEach((group) => group.classList.remove("invalid"));
    $$(".error", form).forEach((el) => { el.textContent = ""; });
    success.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });

  /* ---------- Pre-select service from service cards ---------- */
  $$("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      $("#service").value = link.dataset.service;
    });
  });

  /* ---------- Newsletter ---------- */
  const newsletterForm = $("#newsletterForm");
  const newsletterEmail = $("#newsletterEmail");
  const newsletterMessage = $("#newsletterMessage");

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = newsletterEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      newsletterMessage.textContent = "Please enter a valid email address.";
      newsletterEmail.focus();
      return;
    }
    newsletterMessage.textContent = "You're on the list. Welcome to Aurelia ✦";
    newsletterForm.reset();
  });
});
