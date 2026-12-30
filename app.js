/**
 * Update the Work section here.
 * - Add, remove, or reorder objects to update the project cards.
 * - Leave `url` empty to keep the project link as a placeholder.
 * - Use a four-digit number for `year` so the summary stays automatic.
 * - Optionally add `imageSrcset` for responsive image variants; `image` remains the fallback.
 */
const WORK_PROJECTS = Object.freeze([
  {
    title: "Kalender Indonesia",
    description: "A responsive Indonesian holiday calendar built with vanilla HTML, CSS, and JavaScript.",
    technologies: ["HTML", "CSS","JS"],
    image: "assets/images/projects/optimized/kalender-app-1600.webp",
    imageSrcset: "assets/images/projects/optimized/kalender-app-640.webp 640w, assets/images/projects/optimized/kalender-app-960.webp 960w, assets/images/projects/optimized/kalender-app-1600.webp 1600w",
    imageAlt: "Preview of Kalender Indonesia",
    url: "https://calendar.wahyu.app/",
    year: 2026,
  },
  {
    title: "BOQ Manager",
    description: "An enterprise application for creating BOQs, managing product and customer data, and generating professional documents.",
    technologies: ["JS", "SUPABASE","EXCELJS"],
    image: "assets/images/projects/optimized/boq-manager-boq-editor-1600.webp",
    imageSrcset: "assets/images/projects/optimized/boq-manager-boq-editor-640.webp 640w, assets/images/projects/optimized/boq-manager-boq-editor-960.webp 960w, assets/images/projects/optimized/boq-manager-boq-editor-1600.webp 1600w",
    imageAlt: "Preview of BOQ Manager",
    url: "https://boq-demo.wahyu.app/",
    year: 2026,
  },
  {
    title: "Travel Expense",
    description: "A business application for creating travel advance and expense reports, with live preview, PDF export, and local document storage.",
    technologies: ["JS", "BOOTSTRAP","JSPDF"],
    image: "assets/images/projects/optimized/travel-expense-1600.webp",
    imageSrcset: "assets/images/projects/optimized/travel-expense-640.webp 640w, assets/images/projects/optimized/travel-expense-960.webp 960w, assets/images/projects/optimized/travel-expense-1600.webp 1600w",
    imageAlt: "Preview of Travel Expense",
    url: "https://travel-expense.wahyu.app/",
    year: 2026,
  },
  {
    title: "Perkom Link Portal",
    description: "A responsive, Linktree-inspired internal portal that centralizes essential company links.",
    technologies: ["HTML","CSS","JS","GMAIL API"],
    image: "assets/images/projects/optimized/link-portal-1600.webp",
    imageSrcset: "assets/images/projects/optimized/link-portal-640.webp 640w, assets/images/projects/optimized/link-portal-960.webp 960w, assets/images/projects/optimized/link-portal-1600.webp 1600w",
    imageAlt: "Preview of Perkom Link Portal",
    url: "https://perkom-portal.wahyu.app/",
    year: 2026,
  },
  {
    title: "Perkom Captive Portal",
    description: "A responsive Wi-Fi captive portal interface with sign-in, password updates, and clear connection feedback.",
    technologies: ["HTML","JS","TAILWIND"],
    image: "assets/images/projects/optimized/captive-portal-1600.webp",
    imageSrcset: "assets/images/projects/optimized/captive-portal-640.webp 640w, assets/images/projects/optimized/captive-portal-960.webp 960w, assets/images/projects/optimized/captive-portal-1600.webp 1600w",
    imageAlt: "Preview of Perkom Captive Portal",
    url: "https://captive-portal.wahyu.app/",
    year: 2026,
  },
  {
    title: "blink-182 Tribute Page",
    description: "A responsive tribute page for blink-182, a punk-rock band from California.",
    technologies: ["HTML","CSS","JS"],
    image: "assets/images/projects/optimized/blink-182-tribute-1600.webp",
    imageSrcset: "assets/images/projects/optimized/blink-182-tribute-640.webp 640w, assets/images/projects/optimized/blink-182-tribute-960.webp 960w, assets/images/projects/optimized/blink-182-tribute-1600.webp 1600w",
    imageAlt: "Preview of blink-182 Tribute Page",
    url: "https://blink182.wahyu.app/",
    year: 2025,
  },
  {
    title: "Warung Rasa Website",
    description: "A responsive website for a homemade bakery, featuring a product catalog, an interactive order cart, and WhatsApp ordering.",
    technologies: ["HTML","CSS","JS"],
    image: "assets/images/projects/optimized/warung-rasa-1600.webp",
    imageSrcset: "assets/images/projects/optimized/warung-rasa-640.webp 640w, assets/images/projects/optimized/warung-rasa-960.webp 960w, assets/images/projects/optimized/warung-rasa-1600.webp 1600w",
    imageAlt: "Preview of Warung Rasa Website",
    url: "https://warung-rasa.wahyu.app/",
    year: 2026,
  },
  {
    title: "Allez Shop Landing Page",
    description: "A responsive landing page for a women’s preloved fashion store, featuring a full-screen video hero, a seamless category carousel, and subtle animations.",
    technologies: ["HTML","CSS","JS"],
    image: "assets/images/projects/optimized/allez-shop-1600.webp",
    imageSrcset: "assets/images/projects/optimized/allez-shop-640.webp 640w, assets/images/projects/optimized/allez-shop-960.webp 960w, assets/images/projects/optimized/allez-shop-1600.webp 1600w",
    imageAlt: "Preview of Allez Shop Landing Page",
    url: "https://allez-shop.wahyu.app/",
    year: 2026,
  },
  {
    title: "Shopee Calculator",
    description: "A simple calculator web app to help sellers determine the correct product price on Shopee after fees and deductions.",
    technologies: ["HTML", "CSS", "JS"],
    image: "assets/images/projects/optimized/shopee-calc-1600.webp",
    imageSrcset: "assets/images/projects/optimized/shopee-calc-640.webp 640w, assets/images/projects/optimized/shopee-calc-960.webp 960w, assets/images/projects/optimized/shopee-calc-1600.webp 1600w",
    imageAlt: "Preview of Shopee Calculator",
    url: "https://shopee-calc.wahyu.app/",
    year: 2026,
  },
  {
    title: "Codepolitan Landing Page",
    description: "A responsive course landing page implemented with JavaScript and Bootstrap 4.",
    technologies: ["JS", "BOOTSTRAP"],
    image: "assets/images/projects/optimized/projects-3-1600.webp",
    imageSrcset: "assets/images/projects/optimized/projects-3-640.webp 640w, assets/images/projects/optimized/projects-3-960.webp 960w, assets/images/projects/optimized/projects-3-1600.webp 1600w",
    imageAlt: "Preview of Codepolitan Landing Page",
    url: "https://codepolitan.wahyu.app/",
    year: 2025,
  },
  {
    title: "Dicoding Landing Page",
    description: "A responsive course landing page built with semantic HTML and CSS.",
    technologies: ["HTML", "CSS"],
    image: "assets/images/projects/optimized/projects-2-1600.webp",
    imageSrcset: "assets/images/projects/optimized/projects-2-640.webp 640w, assets/images/projects/optimized/projects-2-960.webp 960w, assets/images/projects/optimized/projects-2-1600.webp 1600w",
    imageAlt: "Preview of Dicoding Landing Page",
    url: "https://dicoding.wahyu.app/",
    year: 2025,
  },
  {
    title: "Museum of Art",
    description: "A responsive museum website built with jQuery and Bootstrap.",
    technologies: ["JS","JQUERY", "BOOTSTRAP"],
    image: "assets/images/projects/optimized/projects-4-1600.webp",
    imageSrcset: "assets/images/projects/optimized/projects-4-640.webp 640w, assets/images/projects/optimized/projects-4-960.webp 960w, assets/images/projects/optimized/projects-4-1600.webp 1600w",
    imageAlt: "Preview of Museum of Art website",
    url: "https://art-museum.wahyu.app/",
    year: 2025,
  },
]);

/**
 * Replace the empty strings below with real destinations.
 * Examples:
 * email: "mailto:hello@example.com"
 * whatsapp: "https://wa.me/6281234567890"
 */
const SITE_LINKS = Object.freeze({
  email: "mailto:wahyu.app@outlook.com",
  whatsapp: "https://wa.me/+6281284439399",
  github: "https://github.com/wahyu-app",
  linkedin: "https://www.linkedin.com/in/wahyu-app",
});
const UNAVAILABLE_LINK_MESSAGE = "This link isn’t available yet. Please check back soon.";
const PROJECT_IMAGE_SIZES = [
  "(max-width: 600px) calc(100vw - 64px)",
  "(max-width: 1023px) calc((100vw - 148px) / 2)",
  "(max-width: 1199px) calc((100vw - 212px) / 2)",
  "(max-width: 1439px) calc((100vw - 256px) / 3)",
  "394.67px",
].join(", ");

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const mobileMenuLinks = [...mobileMenu.querySelectorAll("a")];
const navLinks = [...document.querySelectorAll(".desktop-nav a, .mobile-menu a")];
const trackedSections = [...document.querySelectorAll("main section[id]")];
const heroVisual = document.querySelector(".hero-visual");
const scrollProgress = document.querySelector(".scroll-progress span");
const linkNotice = document.querySelector(".link-notice");
linkNotice.textContent = UNAVAILABLE_LINK_MESSAGE;
const projectsGrid = document.querySelector("[data-projects]");
const projectSummary = document.querySelector("[data-project-summary]");
const projectCardTemplate = document.querySelector("#project-card-template");
const desktopBreakpoint = window.matchMedia("(min-width: 1024px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let noticeTimer;
let scrollFrame;

function applyTheme(theme, persist = true) {
  const nextTheme = theme === "light" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme === "dark" ? "light" : "dark"} theme`);
  themeColor.setAttribute("content", themeColor.dataset[`${nextTheme}Color`]);

  if (persist) {
    localStorage.setItem("wahyu-theme", nextTheme);
  }
}

function closeMenu({ returnFocus = false } = {}) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  mobileMenu.hidden = true;
  document.body.classList.remove("menu-open");

  if (returnFocus) {
    menuToggle.focus();
  }
}

function openMenu() {
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation menu");
  mobileMenu.hidden = false;
  document.body.classList.add("menu-open");
  mobileMenuLinks[0]?.focus();
}

function showPlaceholderNotice() {
  clearTimeout(noticeTimer);
  linkNotice.hidden = false;
  noticeTimer = window.setTimeout(() => {
    linkNotice.hidden = true;
  }, 2600);
}

function configureLink(link, destination) {
  if (!destination) {
    link.href = "#";
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("title", UNAVAILABLE_LINK_MESSAGE);
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showPlaceholderNotice();
    });
    return;
  }

  link.href = destination;
  link.removeAttribute("aria-disabled");
  link.removeAttribute("title");

  if (/^https?:\/\//.test(destination)) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}

function hydrateConfiguredLinks() {
  document.querySelectorAll("[data-link]").forEach((link) => {
    const destination = SITE_LINKS[link.dataset.link];
    configureLink(link, destination);
  });
}

function formatProjectSummary(projects) {
  const count = String(projects.length).padStart(2, "0");
  const label = projects.length === 1 ? "PROJECT" : "PROJECTS";
  const years = projects
    .map(({ year }) => Number(year))
    .filter((year) => Number.isInteger(year) && year >= 1000 && year <= 9999);

  if (!years.length) {
    return `${count} ${label}`;
  }

  const firstYear = Math.min(...years);
  const lastYear = Math.max(...years);
  const yearLabel = firstYear === lastYear ? `${firstYear}` : `${firstYear}–${lastYear}`;

  return `${count} ${label} / ${yearLabel}`;
}

function renderWorkProjects() {
  if (!projectsGrid || !projectSummary || !projectCardTemplate) {
    return;
  }

  const projectCards = document.createDocumentFragment();

  WORK_PROJECTS.forEach((project) => {
    const card = projectCardTemplate.content.firstElementChild.cloneNode(true);
    const image = card.querySelector("img");

    if (project.imageSrcset) {
      image.sizes = PROJECT_IMAGE_SIZES;
      image.srcset = project.imageSrcset;
    }

    image.src = project.image;
    image.alt = project.imageAlt;
    card.querySelector("h3").textContent = project.title;
    card.querySelector(".project-content p").textContent = project.description;
    card.querySelector("[data-project-technologies]").textContent = project.technologies.join(" · ");

    configureLink(card, project.url);
    projectCards.append(card);
  });

  projectsGrid.replaceChildren(projectCards);
  projectSummary.textContent = formatProjectSummary(WORK_PROJECTS);
}

function prepareRevealGroup(elements, stagger = 70) {
  const items = [...elements].filter(Boolean);

  items.forEach((item, index) => {
    item.classList.add("motion-reveal");
    item.style.setProperty("--reveal-delay", `${index * stagger}ms`);
  });

  return items;
}

function initializeHeroMotion() {
  const heroItems = prepareRevealGroup(
    [
      document.querySelector(".hero h1"),
      document.querySelector(".hero-description"),
      document.querySelector(".hero-actions"),
      heroVisual,
    ],
    80,
  );

  heroVisual?.classList.add("motion-reveal--scale");
  return heroItems;
}

function setActiveSection(sectionId) {
  navLinks.forEach((link) => {
    const isActive = sectionId && link.hash === `#${sectionId}`;

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updatePageScrollState() {
  const scrollTop = window.scrollY;
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? Math.min(Math.max(scrollTop / scrollableHeight, 0), 1) : 0;

  siteHeader.classList.toggle("is-scrolled", scrollTop > 12);
  scrollProgress.style.transform = `scaleX(${progress})`;

  if (scrollTop < Math.min(window.innerHeight * 0.35, 280)) {
    setActiveSection(null);
    scrollFrame = null;
    return;
  }

  const viewportMarker = scrollTop + Math.min(window.innerHeight * 0.42, 340);
  const isAtPageEnd = scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let activeSection = null;

  trackedSections.forEach((section) => {
    if (section.offsetTop <= viewportMarker) {
      activeSection = section.id;
    }
  });

  if (isAtPageEnd) {
    activeSection = trackedSections.at(-1)?.id || activeSection;
  }

  setActiveSection(activeSection);
  scrollFrame = null;
}

function requestScrollUpdate() {
  if (scrollFrame) {
    return;
  }

  scrollFrame = requestAnimationFrame(updatePageScrollState);
}

function initializeInteractiveMotion() {
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);

  updatePageScrollState();
}

function initializeScrollMotion(heroItems = []) {
  if (!("IntersectionObserver" in window)) {
    heroItems.forEach((item) => item.classList.add("is-revealed"));
    return;
  }

  const revealGroups = [
    [document.querySelectorAll(".skills-section .section-heading"), 0],
    [document.querySelectorAll(".skill-card"), 70],
    [document.querySelectorAll(".about-copy, .metrics > div"), 80],
    [document.querySelectorAll(".work-section .section-heading"), 0],
    [document.querySelectorAll(".project-card"), 80],
    [document.querySelectorAll(".services-section .section-heading"), 0],
    [document.querySelectorAll(".service-card"), 90],
    [document.querySelectorAll(".contact-section > *"), 70],
    [document.querySelectorAll(".footer-brand, .footer-links nav, .footer-bottom"), 70],
  ];

  const revealItems = [
    ...heroItems,
    ...revealGroups.flatMap(([elements, stagger]) => prepareRevealGroup(elements, stagger)),
  ];
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          entry.target.classList.add("is-revealed");
          return;
        }

        if (!entry.isIntersecting) {
          entry.target.classList.remove("is-revealed");
        }
      });
    },
    {
      threshold: [0, 0.15],
      rootMargin: "0px",
    },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

function initializeMotion() {
  if (reducedMotion.matches) {
    return;
  }

  const heroItems = initializeHeroMotion();
  initializeScrollMotion(heroItems);
}

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  isOpen ? closeMenu({ returnFocus: true }) : openMenu();
});

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mobileMenu.hidden) {
    closeMenu({ returnFocus: true });
  }
});

document.addEventListener("click", (event) => {
  if (!mobileMenu.hidden && !event.target.closest(".site-header")) {
    closeMenu();
  }
});

desktopBreakpoint.addEventListener("change", (event) => {
  if (event.matches) {
    closeMenu();
  }
});

renderWorkProjects();
applyTheme(root.dataset.theme, false);
hydrateConfiguredLinks();
initializeMotion();
initializeInteractiveMotion();
