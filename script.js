(function () {
  "use strict";

  const cfg = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};
  if (typeof SITE_CONFIG === "undefined") {
    console.error("SITE_CONFIG missing — ensure config.js loads before script.js.");
  }

  function digitsOnly(s) {
    return String(s || "").replace(/\D/g, "");
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text ?? "";
  }

  function setAttr(id, attr, value) {
    const el = document.getElementById(id);
    if (el) el.setAttribute(attr, value ?? "");
  }

  function applyDocumentMeta() {
    const title = cfg.businessName ? `${cfg.businessName} — ${cfg.tagline || ""}`.trim() : "";
    document.title = title || "Business";
    const meta = document.getElementById("meta-description");
    if (meta) {
      const desc = [cfg.tagline, cfg.about].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
      meta.setAttribute("content", desc.slice(0, 155));
    }
  }

  function applyNavbar() {
    setText("nav-brand", cfg.businessName || "");
    const brand = document.getElementById("nav-brand");
    if (brand) brand.setAttribute("aria-label", cfg.businessName || "Home");
  }

  function applyHero() {
    const h = cfg.hero || {};
    const desk = h.desktopImage || "";
    const mob = h.mobileImage || desk;

    const img = document.getElementById("hero-img-desktop");
    const srcMob = document.getElementById("hero-source-mobile");
    if (img) {
      img.src = desk;
      img.alt = h.heading || "Hero image";
    }
    if (srcMob) srcMob.setAttribute("srcset", mob);

    setText("hero-tagline", cfg.tagline || "");
    setText("hero-heading", h.heading || "");
    setText("hero-subtext", h.subtext || "");

    const primary = document.getElementById("hero-btn-primary");
    const secondary = document.getElementById("hero-btn-secondary");
    if (primary) {
      primary.textContent = h.primaryButton || "";
      primary.href = h.primaryButtonTarget || "#contact";
    }
    if (secondary) {
      secondary.textContent = h.secondaryButton || "";
      secondary.href = h.secondaryButtonTarget || "#services";
    }
  }

  function applySectionsTitles() {
    const s = cfg.sections || {};
    setText("services-title", s.servicesTitle || "Our Services");
    setText("about-title", s.aboutTitle || "About Us");
    setText("gallery-title", s.galleryTitle || "Gallery");
    setText("testimonials-title", s.testimonialsTitle || "Testimonials");
    setText("contact-title", s.contactTitle || "Contact");
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid || !Array.isArray(cfg.services)) return;
    grid.innerHTML = "";
    cfg.services.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "service-card reveal";
      card.innerHTML =
        '<h3 class="service-card__title"></h3><p class="service-card__desc"></p>';
      card.querySelector(".service-card__title").textContent = item.title || "";
      card.querySelector(".service-card__desc").textContent = item.description || "";
      grid.appendChild(card);
    });
  }

  function renderAbout() {
    const body = document.getElementById("about-body");
    if (!body) return;
    body.innerHTML = "";
    const text = cfg.about || "";
    const parts = text.split(/\n\n+/).map(function (p) {
      return p.trim();
    }).filter(Boolean);
    parts.forEach(function (para) {
      const p = document.createElement("p");
      p.textContent = para;
      body.appendChild(p);
    });
    if (!parts.length) {
      const p = document.createElement("p");
      p.textContent = text;
      body.appendChild(p);
    }
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !Array.isArray(cfg.gallery)) return;
    grid.innerHTML = "";
    cfg.gallery.forEach(function (item, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item";
      btn.setAttribute("aria-label", "Open image " + (i + 1));
      const img = document.createElement("img");
      img.className = "gallery-item__img";
      img.src = item.src || "";
      img.alt = item.alt || "";
      img.loading = "lazy";
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLightbox(item.src || "", item.alt || "");
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(item.src || "", item.alt || "");
        }
      });
      grid.appendChild(btn);
    });
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid || !Array.isArray(cfg.testimonials)) return;
    grid.innerHTML = "";
    cfg.testimonials.forEach(function (t) {
      const card = document.createElement("article");
      card.className = "testimonial-card reveal";
      card.innerHTML =
        '<p class="testimonial-card__quote"></p><div class="testimonial-card__footer">' +
        '<span class="testimonial-card__name"></span><span class="testimonial-card__role"></span></div>';
      card.querySelector(".testimonial-card__quote").textContent = t.quote || "";
      card.querySelector(".testimonial-card__name").textContent = t.name || "";
      card.querySelector(".testimonial-card__role").textContent = t.role || "";
      grid.appendChild(card);
    });
  }

  function applyCTA() {
    setText("cta-text", cfg.ctaText || "");
    const btn = document.getElementById("cta-button");
    if (btn) {
      btn.textContent = cfg.ctaButtonText || "";
      btn.href = cfg.ctaButtonTarget || "#contact";
    }
  }

  function applyContact() {
    const phone = cfg.phone || "0000000000";
    const tel = digitsOnly(phone);
    const phoneEl = document.getElementById("contact-phone");
    if (phoneEl) {
      phoneEl.textContent = phone;
      phoneEl.href = tel ? "tel:" + tel : "#";
    }
    setText("contact-address", cfg.address || "");
    setText("contact-timing", cfg.timing || "");
  }

  function applyFooter() {
    setText("footer-brand", cfg.businessName || "");
    setText("footer-tagline", cfg.tagline || "");
    const y = new Date().getFullYear();
    const fb = document.getElementById("footer-copy");
    if (fb) {
      fb.textContent =
        "© " + y + (cfg.businessName ? " " + cfg.businessName : "") + ". All rights reserved.";
    }
  }

  function applyWhatsApp() {
    const wa = document.getElementById("whatsapp-btn");
    if (!wa) return;
    const cc = digitsOnly(cfg.whatsappCountryCode || "91");
    const num = digitsOnly(cfg.phone || "");
    const msg = encodeURIComponent(cfg.whatsappDefaultMessage || "");
    if (cc && num) {
      wa.href = "https://wa.me/" + cc + num + (msg ? "?text=" + msg : "");
    } else {
      wa.href = "#contact";
      wa.addEventListener("click", function (e) {
        e.preventDefault();
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }

  /* ——— Lightbox ——— */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
    setTimeout(function () {
      lightbox.hidden = true;
    }, 280);
  }

  /* ——— Navbar scroll + mobile menu ——— */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  function onScrollNav() {
    if (!navbar) return;
    if (window.scrollY > 32) navbar.classList.add("navbar--scrolled");
    else navbar.classList.remove("navbar--scrolled");
  }

  function closeMobileNav() {
    if (!navbar || !navToggle) return;
    navbar.classList.remove("navbar--open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMobileNav() {
    if (!navbar || !navToggle) return;
    const open = navbar.classList.toggle("navbar--open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  /* ——— Scroll reveal ——— */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) {
        el.classList.add("reveal--visible");
      });
      return;
    }
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  function wireNavLinks() {
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMobileNav();
      });
    });
  }

  function init() {
    applyDocumentMeta();
    applyNavbar();
    applyHero();
    applySectionsTitles();
    renderServices();
    renderAbout();
    renderGallery();
    renderTestimonials();
    applyCTA();
    applyContact();
    applyFooter();
    applyWhatsApp();

    onScrollNav();
    window.addEventListener("scroll", onScrollNav, { passive: true });

    navToggle?.addEventListener("click", toggleMobileNav);
    wireNavLinks();

    lightboxClose?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox?.classList.contains("is-open")) closeLightbox();
    });

    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
