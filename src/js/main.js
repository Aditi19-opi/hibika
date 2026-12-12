/**
 * HIBIKI — Shared UI Interactions & Motion Controller
 * Pure presentation & navigation enhancements preserving static site behavior.
 */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNavigation();
  initDesktopShopDropdown();
  initActiveNavHighlight();
  initScrollUI();
  initScrollReveal();
  initFaqAccordions();
  initRecruitTabs();
  initStaffFilters();
  initContactFormFeedback();
  initHomeVoiceSwiper();
});

function initMobileNavigation() {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const hamburgerIcon = document.getElementById("hamburgerIcon");
  const closeIcon = document.getElementById("closeIcon");

  if (menuBtn && mobileMenu) {
    const setMenuOpen = (isOpen) => {
      mobileMenu.classList.toggle("translate-x-full", !isOpen);
      if (hamburgerIcon) hamburgerIcon.classList.toggle("hidden", isOpen);
      if (closeIcon) closeIcon.classList.toggle("hidden", !isOpen);
      document.body.classList.toggle("overflow-hidden", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    };

    menuBtn.addEventListener("click", () => {
      const willOpen = mobileMenu.classList.contains("translate-x-full");
      setMenuOpen(willOpen);
    });

    // Close drawer when clicking a navigation link inside it
    mobileMenu.querySelectorAll("a[href]").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.classList.contains("translate-x-full")) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  const shopToggle = document.getElementById("shopToggle");
  const shopSubmenu = document.getElementById("shopSubmenu");
  const shopIcon = document.getElementById("shopIcon");

  if (shopToggle && shopSubmenu) {
    shopToggle.addEventListener("click", () => {
      shopSubmenu.classList.toggle("hidden");
      const isHidden = shopSubmenu.classList.contains("hidden");
      if (shopIcon) {
        shopIcon.textContent = isHidden ? "+" : "−";
      }
      shopToggle.setAttribute("aria-expanded", String(!isHidden));
    });
  }
}

function initDesktopShopDropdown() {
  const toggle = document.getElementById("desktopShopToggle");
  const menu = document.getElementById("desktopShopMenu");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !menu.classList.contains("hidden");
    setOpen(!isOpen);
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function initActiveNavHighlight() {
  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("[data-nav-page]").forEach((el) => {
    const target = (el.getAttribute("data-nav-page") || "").toLowerCase();
    if (target === currentFile) {
      el.classList.add("is-active");
      el.setAttribute("aria-current", "page");
    }
  });
}

function initScrollUI() {
  const header = document.querySelector(".hibiki-header");
  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");

  const updateOnScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 16);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollY > 480);
    }
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
}

function initScrollReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || typeof IntersectionObserver === "undefined") {
    items.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  items.forEach((el) => {
    const delay = el.getAttribute("data-reveal-delay");
    if (delay) {
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

function initFaqAccordions() {
  const triggers = document.querySelectorAll("[data-faq-trigger]");
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest("[data-faq-item]");
      if (!item) return;
      const panel = item.querySelector("[data-faq-panel]");
      const icon = trigger.querySelector("[data-faq-icon]");
      if (!panel) return;

      const isOpen = panel.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      if (icon) {
        icon.textContent = isOpen ? "−" : "+";
      }
    });
  });
}

function initRecruitTabs() {
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  const tabPanels = document.querySelectorAll("[data-tab-panel]");
  if (!tabButtons.length || !tabPanels.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab-target");

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-selected", String(active));
        b.classList.toggle("bg-black", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("text-black", !active);
      });

      tabPanels.forEach((panel) => {
        const match = panel.getAttribute("data-tab-panel") === targetId;
        panel.classList.toggle("hidden", !match);
      });
    });
  });
}

function initStaffFilters() {
  const filterBtns = document.querySelectorAll("[data-staff-filter]");
  const cards = document.querySelectorAll("[data-staff-card]");
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-staff-filter");

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        b.classList.toggle("bg-black", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("text-black", !active);
      });

      cards.forEach((card) => {
        const cardCat = card.getAttribute("data-staff-category");
        const visible = category === "all" || cardCat === category;
        card.classList.toggle("hidden", !visible);
      });
    });
  });
}

function initContactFormFeedback() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const statusBox = document.getElementById("contactFormStatus");
  const email = document.getElementById("contactEmail");
  const emailConfirm = document.getElementById("contactEmailConfirm");
  const consent = document.getElementById("privacyConsent");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let hasError = false;

    form.querySelectorAll("[required]").forEach((field) => {
      const empty = field.type === "checkbox" ? !field.checked : !field.value.trim();
      field.classList.toggle("is-invalid", empty);
      if (empty) hasError = true;
    });

    if (email && emailConfirm && email.value.trim() !== emailConfirm.value.trim()) {
      emailConfirm.classList.add("is-invalid");
      hasError = true;
    }

    if (consent && !consent.checked) {
      hasError = true;
    }

    if (!statusBox) return;
    statusBox.classList.remove("hidden");

    if (hasError) {
      statusBox.className =
        "mt-6 rounded-xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800";
      statusBox.textContent =
        "必須項目・メールアドレスの一致・個人情報保護方針への同意をご確認ください。";
      return;
    }

    statusBox.className =
      "mt-6 rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-4 text-sm text-emerald-900";
    statusBox.textContent =
      "入力内容の確認が完了しました。本サイトは静的フロントエンドのため、実際のご予約は公式LINEまたはお電話（045-459-9868）をご利用ください。";
  });

  form.querySelectorAll("input, select, textarea").forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("is-invalid"));
    field.addEventListener("change", () => field.classList.remove("is-invalid"));
  });
}

function initHomeVoiceSwiper() {
  if (typeof Swiper === "undefined") return;
  const swiperEl = document.querySelector(".mySwiper");
  if (!swiperEl) return;

  new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 24,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".hibiki-swiper-next",
      prevEl: ".hibiki-swiper-prev",
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1200: {
        slidesPerView: 3,
      },
    },
  });
}
