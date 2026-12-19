// NANDA Navigation & Header Controller
window.toggleNandaEcosystem = function(open) {
  var modal = document.getElementById("nandaEcosystemModal");
  var trigger = document.getElementById("nandaEcosystemTrigger");
  if (!modal) return;
  if (open) {
    modal.classList.add("nanda-ecosystem-modal--open");
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
    // Force layout reflow so the CSS transition begins from initial state
    void modal.offsetWidth;
    modal.classList.add("nanda-ecosystem-modal--visible");
    modal.setAttribute("aria-hidden", "false");
    if (trigger) trigger.setAttribute("aria-expanded", "true");
  } else {
    modal.classList.remove("nanda-ecosystem-modal--visible");
    modal.setAttribute("aria-hidden", "true");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(function() {
      if (!modal.classList.contains("nanda-ecosystem-modal--visible")) {
        modal.classList.remove("nanda-ecosystem-modal--open");
        modal.style.display = "none";
      }
    }, 300);
  }
};

window._bayAreaSavedScrollY = null;
window._bayAreaOpenedInPage = false;

window.toggleBayAreaModal = function(open, shouldUpdateUrl) {
  if (typeof shouldUpdateUrl === "undefined") shouldUpdateUrl = true;
  var modal = document.getElementById("nandaBayAreaModal");
  if (!modal) return;

  var currentPath = window.location.pathname.replace(/\/$/, "");
  var isBayAreaUrl = currentPath.endsWith("/community/global-chapters/sf-bay-area");

  if (open) {
    // If opening from within the chapter page, save the exact scroll position
    if (!isBayAreaUrl) {
      window._bayAreaSavedScrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || 0;
      window._bayAreaOpenedInPage = true;
    }

    modal.classList.add("nanda-bayarea-modal--open");
    document.body.style.overflow = "hidden";
    void modal.offsetWidth; // Force layout reflow
    modal.classList.add("nanda-bayarea-modal--visible");
    modal.setAttribute("aria-hidden", "false");

    if (shouldUpdateUrl && !isBayAreaUrl) {
      try {
        history.pushState({ bayAreaModal: true }, "", "/community/global-chapters/sf-bay-area/");
      } catch (e) {}
    }
  } else {
    modal.classList.remove("nanda-bayarea-modal--visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(function() {
      if (!modal.classList.contains("nanda-bayarea-modal--visible")) {
        modal.classList.remove("nanda-bayarea-modal--open");
      }
    }, 320);

    if (shouldUpdateUrl) {
      if (window._bayAreaOpenedInPage) {
        // Opened from within /community/global-chapters/
        // Use replaceState to change URL back without firing popstate / triggering Material instant page re-fetch
        try {
          history.replaceState(null, "", "/community/global-chapters/");
        } catch (e) {}

        // Restore scroll position so user never gets thrown to the top of the page
        if (typeof window._bayAreaSavedScrollY === "number") {
          var targetY = window._bayAreaSavedScrollY;
          window.scrollTo({ top: targetY, behavior: "instant" });
          requestAnimationFrame(function() {
            window.scrollTo({ top: targetY, behavior: "instant" });
          });
        }
      } else if (isBayAreaUrl) {
        // Direct cold load on /community/global-chapters/sf-bay-area/
        // Exit to the SF Bay Area chapter card on /community/global-chapters/
        window.location.href = "/community/global-chapters/#chapter-sf-bay-area";
      }
    } else {
      if (typeof window._bayAreaSavedScrollY === "number") {
        var targetY = window._bayAreaSavedScrollY;
        window.scrollTo({ top: targetY, behavior: "instant" });
        requestAnimationFrame(function() {
          window.scrollTo({ top: targetY, behavior: "instant" });
        });
      }
    }
  }
};

// Global Escape Key Listener
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape" || e.key === "Esc" || e.keyCode === 27) {
    if (typeof window.closeNandaLightbox === "function") {
      var lbModal = document.getElementById("nandaLightboxModal");
      if (lbModal && lbModal.classList.contains("nanda-lightbox-modal--visible")) {
        window.closeNandaLightbox();
        return;
      }
    }
    if (typeof window.toggleNandaEcosystem === "function") {
      var ecoModal = document.getElementById("nandaEcosystemModal");
      if (ecoModal && (ecoModal.classList.contains("nanda-ecosystem-modal--open") || ecoModal.classList.contains("nanda-ecosystem-modal--visible"))) {
        window.toggleNandaEcosystem(false);
      }
    }
    if (typeof window.toggleBayAreaModal === "function") {
      var bayModal = document.getElementById("nandaBayAreaModal");
      if (bayModal && (bayModal.classList.contains("nanda-bayarea-modal--open") || bayModal.classList.contains("nanda-bayarea-modal--visible"))) {
        window.toggleBayAreaModal(false, true);
      }
    }
  }
});

const GITHUB_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
</svg>`;

const LINKEDIN_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 3 18 18" fill="currentColor" aria-hidden="true">
  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 1.63 1.64c0-.9-.73-1.64-1.63-1.64Z"/>
</svg>`;

const YOUTUBE_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
</svg>`;

const DISCORD_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
</svg>`;

const TWITTER_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
</svg>`;

const SITE_PAGES = [
  { path: "/", title: "Home", section: "" },
  { path: "/research/", title: "Overview", section: "Research" },
  { path: "/publication/", title: "Publications", section: "Research" },
  { path: "/publication/nanda-index/", title: "NANDA Index", section: "Research" },
  { path: "/publication/get-involved/", title: "Get Involved", section: "Research" },
  { path: "/projects/", title: "Overview", section: "Projects" },
  { path: "/community/", title: "Overview", section: "Community" },
  { path: "/community/global-chapters/", title: "Global Chapters", section: "Community" },
  { path: "/developer/open-source/", title: "Open Source", section: "Contribute" },
  { path: "/developer/hackathons/", title: "Hackathons", section: "Contribute" },
  { path: "/developer/fellowships/", title: "Fellowships", section: "Contribute" },
  { path: "/resources/faq/", title: "FAQ", section: "Resources" },
  { path: "/resources/talks-archive/", title: "Talks & Archive", section: "Resources" },
  { path: "/resources/video-vault/", title: "Video Vault", section: "Resources" },
  { path: "/people/advisors/", title: "Advisors & Speakers", section: "People & Talent" },
  { path: "/people/team/", title: "Team", section: "People & Talent" },
  { path: "/about/project-nanda/", title: "Project NANDA", section: "About" }
];

function setupSidebarStructure() {
  document.querySelectorAll(".md-sidebar--primary .md-nav--primary").forEach(nav => {
    // Clean unwanted elements
    nav.querySelectorAll(".md-nav__source, > .md-nav__title, label.md-nav__title, .md-nav--secondary, .nanda-sidebar-footer, label[for='__toc']").forEach(el => el.remove());

    let header = nav.querySelector(".nanda-sidebar-header");
    if (!header) {
      // Fallback: create header if not already rendered by Jinja template
      const origLogo = nav.querySelector("a.md-logo, a[data-md-component='logo']");
      const logoHref = origLogo ? (origLogo.getAttribute("href") || ".") : ".";
      header = document.createElement("div");
      header.className = "nanda-sidebar-header";
      header.innerHTML = `
        <a href="${logoHref}" class="nanda-sidebar-logo" aria-label="Project NANDA Home" data-md-component="logo">
          <img src="assets/logo.svg" alt="Project NANDA" class="nanda-sidebar-logo-img">
        </a>
      `;
      nav.insertBefore(header, nav.firstChild);
    }

    const logoLink = header.querySelector(".nanda-sidebar-logo");
    if (logoLink) {
      logoLink.onclick = (e) => {
        // If drawer on mobile is open, close it
        const drawer = document.getElementById("__drawer");
        if (drawer && drawer.checked) {
          drawer.checked = false;
        }
        // Ensure default section state when returning to home
        saveOpenedSections(new Set(["Research"]));
      };
    }
  });
}

function getOpenedSections() {
  try {
    const raw = sessionStorage.getItem("nanda_opened_sections");
    if (raw) {
      return new Set(JSON.parse(raw));
    }
  } catch (e) {}
  return new Set(["Research"]); // Default Research is open
}

function saveOpenedSections(openedSet) {
  try {
    sessionStorage.setItem("nanda_opened_sections", JSON.stringify(Array.from(openedSet)));
  } catch (e) {}
}

function getSectionName(sectionItem) {
  const label = sectionItem.querySelector("> label.md-nav__link, > .md-nav__link");
  return label ? label.textContent.trim() : "";
}

function setupSidebarNavigation() {
  let isHomepage = false;
  let currentPath = window.location.pathname.replace(/\/index\.html$/, "/");
  if (!currentPath.endsWith("/")) {
    currentPath += "/";
  }
  if (currentPath === "/" || currentPath.endsWith("/site/")) {
    isHomepage = true;
  }

  const openedSections = getOpenedSections();
  const nestedSections = document.querySelectorAll(".md-nav--primary .md-nav__item--nested");

  nestedSections.forEach((section, index) => {
    const name = getSectionName(section);
    const activeChild = section.querySelector("a.md-nav__link--active, .md-nav__item--active");
    const toggle = section.querySelector("input.md-nav__toggle");

    if (activeChild && name) {
      openedSections.add(name);
    }
    if (isHomepage && index === 0 && name) {
      openedSections.add(name);
    }

    if (toggle) {
      // Multiple sections can be open simultaneously
      if (openedSections.has(name) || activeChild || (isHomepage && index === 0)) {
        toggle.checked = true;
      }

      // Track individual toggle checkbox state changes
      toggle.onchange = () => {
        if (toggle.checked) {
          openedSections.add(name);
        } else {
          openedSections.delete(name);
        }
        saveOpenedSections(openedSections);
      };
    }
  });

  saveOpenedSections(openedSections);

  // When clicking a top-level section header label, expand it without closing any other open sections
  document.querySelectorAll(".md-nav--primary > .md-nav__list > .md-nav__item--nested > label.md-nav__link").forEach(label => {
    label.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      const parentItem = label.closest(".md-nav__item--nested");
      if (!parentItem) return;

      const name = getSectionName(parentItem);
      if (name) {
        openedSections.add(name);
        saveOpenedSections(openedSections);
      }

      const toggle = parentItem.querySelector("input.md-nav__toggle");
      if (toggle) {
        toggle.checked = !toggle.checked;
        if (toggle.checked) {
          openedSections.add(name);
        } else {
          openedSections.delete(name);
        }
        saveOpenedSections(openedSections);
      }
    };
  });
}

// Previous / Next Page End Navigation
function setupPagePagination() {
  const contentWrapper = document.querySelector(".md-content .md-typeset");
  if (!contentWrapper) return;

  // Remove existing pagination if any
  document.querySelectorAll(".nanda-page-nav").forEach(el => el.remove());

  // Normalize path
  let currentPath = window.location.pathname.replace(/\/index\.html$/, "/");
  if (!currentPath.endsWith("/")) {
    currentPath += "/";
  }

  let currentIndex = SITE_PAGES.findIndex(p => p.path === currentPath);
  if (currentIndex === -1) {
    // fallback exact match
    currentIndex = SITE_PAGES.findIndex(p => window.location.pathname.includes(p.path) && p.path !== "/");
  }
  if (currentIndex === -1 && (currentPath === "/" || currentPath.endsWith("/site/"))) {
    currentIndex = 0;
  }

  if (currentIndex === -1) return;

  const prevPage = currentIndex > 0 ? SITE_PAGES[currentIndex - 1] : null;
  const nextPage = currentIndex < SITE_PAGES.length - 1 ? SITE_PAGES[currentIndex + 1] : null;

  if (!prevPage && !nextPage) return;

  const navEl = document.createElement("nav");
  navEl.className = "nanda-page-nav";
  navEl.setAttribute("aria-label", "Page navigation");

  const prevLabel = prevPage ? (prevPage.section ? `${prevPage.section} - ${prevPage.title}` : prevPage.title) : "";
  const nextLabel = nextPage ? (nextPage.section ? `${nextPage.section} - ${nextPage.title}` : nextPage.title) : "";

  navEl.innerHTML = `
    ${prevPage ? `
      <a href="${prevPage.path}" class="nanda-page-nav__link nanda-page-nav__link--prev" aria-label="Previous: ${prevLabel}">
        <span class="nanda-page-nav__direction">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Previous
        </span>
        <span class="nanda-page-nav__title">${prevLabel}</span>
      </a>
    ` : `<div class="nanda-page-nav__spacer"></div>`}

    ${nextPage ? `
      <a href="${nextPage.path}" class="nanda-page-nav__link nanda-page-nav__link--next" aria-label="Next: ${nextLabel}">
        <span class="nanda-page-nav__direction">
          Next
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </span>
        <span class="nanda-page-nav__title">${nextLabel}</span>
      </a>
    ` : `<div class="nanda-page-nav__spacer"></div>`}
  `;

  contentWrapper.appendChild(navEl);
}

// Header Actions: Compact social icon links (GitHub, LinkedIn, YouTube, Discord, X/Twitter)
function setupHeaderSocials() {
  const headerInner = document.querySelector(".md-header__inner");
  if (!headerInner) return;

  // Clean out standard header source to avoid default styling clashes
  let existingSource = headerInner.querySelector(".md-header__source");
  if (existingSource) {
    existingSource.remove();
  }

  let actionsContainer = headerInner.querySelector(".nanda-header-actions");
  if (!actionsContainer) {
    actionsContainer = document.createElement("div");
    actionsContainer.className = "nanda-header-actions";
    headerInner.appendChild(actionsContainer);
  }

  actionsContainer.innerHTML = `
    <a href="https://github.com/projnanda" target="_blank" rel="noopener noreferrer" class="nanda-header-social nanda-header-github-icon" title="NANDA on GitHub" aria-label="GitHub">
      ${GITHUB_ICON_SVG}
    </a>
    <a href="https://www.linkedin.com/company/projectnanda/" target="_blank" rel="noopener noreferrer" class="nanda-header-social nanda-header-linkedin" title="NANDA on LinkedIn" aria-label="LinkedIn">
      ${LINKEDIN_ICON_SVG}
    </a>
    <a href="https://www.youtube.com/@ProjectNANDA" target="_blank" rel="noopener noreferrer" class="nanda-header-social nanda-header-youtube" title="NANDA on YouTube" aria-label="YouTube">
      ${YOUTUBE_ICON_SVG}
    </a>
    <a href="https://discord.com/invite/BxnPBEqd88" target="_blank" rel="noopener noreferrer" class="nanda-header-social nanda-header-discord" title="NANDA on Discord" aria-label="Discord">
      ${DISCORD_ICON_SVG}
    </a>
    <a href="https://x.com/ProjNanda" target="_blank" rel="noopener noreferrer" class="nanda-header-social nanda-header-x" title="NANDA on X (Twitter)" aria-label="Twitter">
      ${TWITTER_ICON_SVG}
    </a>
  `;
}

function setupScrollLockOnDrawer() {
  const drawerToggle = document.getElementById("__drawer");
  if (!drawerToggle) return;

  const updateScrollLock = () => {
    if (window.innerWidth < 1220) {
      if (drawerToggle.checked) {
        document.body.classList.add("nanda-drawer-open");
        document.documentElement.classList.add("nanda-drawer-open");
      } else {
        document.body.classList.remove("nanda-drawer-open");
        document.documentElement.classList.remove("nanda-drawer-open");
      }
    } else {
      document.body.classList.remove("nanda-drawer-open");
      document.documentElement.classList.remove("nanda-drawer-open");
    }
  };

  drawerToggle.addEventListener("change", updateScrollLock);
  window.addEventListener("resize", updateScrollLock);
}

function setupBackToTopButton() {
  let btn = document.getElementById("nandaBackToTop");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "nandaBackToTop";
    btn.className = "nanda-back-to-top";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
      <span>Back to top</span>
    `;
    document.body.appendChild(btn);

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const handleScroll = () => {
    if (window.scrollY > 250) {
      btn.classList.add("nanda-back-to-top--visible");
    } else {
      btn.classList.remove("nanda-back-to-top--visible");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

const STANDALONE_REDIRECT_PREFIXES = ["/hal", "/webagentica", "/brandkit", "/workshops"];

function isStandaloneRedirectPath(pathname) {
  if (!pathname) return false;
  const normalized = pathname.toLowerCase();
  return STANDALONE_REDIRECT_PREFIXES.some(
    prefix => normalized === prefix || normalized.startsWith(prefix + "/")
  );
}

function isExternalLink(href, linkElement) {
  if (!href) return false;
  href = href.trim();
  if (href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return false;
  }
  try {
    const currentOrigin = window.location.origin.toLowerCase();
    const url = new URL(href, window.location.href);
    const targetHost = url.hostname.toLowerCase();
    const targetOrigin = url.origin.toLowerCase();
    const pathLower = url.pathname.toLowerCase();

    // PDF documents and standalone microsites always open in a new tab
    if (pathLower.endsWith(".pdf") || isStandaloneRedirectPath(pathLower)) {
      return true;
    }

    // Relative links without scheme that aren't standalone/PDF stay in same tab
    if (!/^(?:https?:)?\/\//i.test(href)) {
      return false;
    }

    // Exact origin match (handles localhost, 127.0.0.1, pages.dev, projectnanda.org, etc.)
    if (targetOrigin === currentOrigin) {
      return false;
    }

    // Whitelist known internal production / development domains
    if (
      targetHost === "projectnanda.org" ||
      targetHost === "www.projectnanda.org" ||
      targetHost === "nanda.ai" ||
      targetHost === "www.nanda.ai" ||
      targetHost === "localhost" ||
      targetHost === "127.0.0.1"
    ) {
      return false;
    }

    // All other domains or external subdomains (like nest.projectnanda.org, nandatown.projectnanda.org, etc.) are external
    return true;
  } catch (e) {
    return false;
  }
}

function setupExternalLinks() {
  document.querySelectorAll("a").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;

    if (isExternalLink(href, link)) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      if (!link.getAttribute("title")) {
        link.setAttribute("title", "Opens in a new tab");
      }
      if (link.textContent.includes("↗")) {
        link.classList.add("nanda-has-arrow");
      }
    } else {
      // Internal site link: ensure target="_blank" is never set
      if (link.getAttribute("target") === "_blank") {
        link.removeAttribute("target");
      }
      const rel = link.getAttribute("rel");
      if (rel === "noopener noreferrer" || rel === "noopener") {
        link.removeAttribute("rel");
      }
    }

    // Prevent double redirect icons: if link text node contains multiple ↗, clean it
    if (link.childNodes.length === 1 && link.childNodes[0].nodeType === 3) {
      if (/↗\s*↗+/.test(link.textContent)) {
        link.textContent = link.textContent.replace(/↗\s*↗+/g, "↗");
      }
    }
  });
}

// Global capture-phase click listener: ensures internal navigation stays in the same tab
document.addEventListener("click", function(e) {
  const link = e.target.closest("a");
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;

  if (isExternalLink(href, link)) {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  } else {
    // Internal link: ensure target="_blank" is NOT present so it stays in the same tab
    if (link.getAttribute("target") === "_blank") {
      link.removeAttribute("target");
    }
  }
}, true);

function setupHeaderScrollFade() {
  const handleScroll = () => {
    const actions = document.querySelector(".nanda-header-actions");
    if (!actions) return;
    if (window.scrollY > 30) {
      actions.style.opacity = "0";
      actions.style.pointerEvents = "none";
      actions.style.transform = "translateY(-8px)";
    } else {
      actions.style.opacity = "1";
      actions.style.pointerEvents = "auto";
      actions.style.transform = "translateY(0)";
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

function updateWireTimestamps() {
  document.querySelectorAll(".nanda-wire-rel[data-timestamp]").forEach(el => {
    const ts = Date.parse(el.getAttribute("data-timestamp"));
    if (isNaN(ts)) return;
    const diffMs = Date.now() - ts;
    const mins = Math.floor(diffMs / 60000);
    const hrs = Math.floor(diffMs / 3600000);
    const days = Math.floor(diffMs / 86400000);
    let label = "";
    if (mins < 60) {
      label = mins <= 1 ? "Just now" : `${mins} minutes ago`;
    } else if (hrs < 24) {
      label = hrs === 1 ? "1 hour ago" : `${hrs} hours ago`;
    } else if (days < 7) {
      label = days === 1 ? "1 day ago" : `${days} days ago`;
    } else if (days < 30) {
      const weeks = Math.floor(days / 7);
      label = weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
    } else {
      const months = Math.floor(days / 30);
      label = months === 1 ? "1 month ago" : `${months} months ago`;
    }
    el.textContent = label;
  });
}

function setupEcosystemModal() {
  // Global delegated click listener ensures clicks always work regardless of navigation state
  if (window._nandaEcosystemInitialized) return;
  window._nandaEcosystemInitialized = true;

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("#nandaEcosystemTrigger");
    if (trigger) {
      e.preventDefault();
      window.toggleNandaEcosystem(true);
      return;
    }

    const ecoLink = e.target.closest("#nandaEcosystemModal a.nanda-ecosystem-card");
    if (ecoLink && !ecoLink.getAttribute("target")) {
      window.toggleNandaEcosystem(false);
      return;
    }

    const closeBtn = e.target.closest("#nandaEcosystemClose");
    const backdrop = e.target.closest("#nandaEcosystemBackdrop");
    if (closeBtn || backdrop) {
      e.preventDefault();
      window.toggleNandaEcosystem(false);
    }
  });
}

// First-Principles Fullscreen Lightbox Controller
var _lightboxLastOpenedAt = 0;

window.getOrCreateNandaLightbox = function() {
  var modal = document.getElementById("nandaLightboxModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "nandaLightboxModal";
    modal.className = "nanda-lightbox-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = [
      '<div class="nanda-lightbox-backdrop" id="nandaLightboxBackdrop"></div>',
      '<button class="nanda-lightbox-close" id="nandaLightboxClose" aria-label="Close fullscreen view" type="button">',
      '  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">',
      '    <line x1="18" y1="6" x2="6" y2="18"></line>',
      '    <line x1="6" y1="6" x2="18" y2="18"></line>',
      '  </svg>',
      '</button>',
      '<div class="nanda-lightbox-stage" id="nandaLightboxStage">',
      '  <img class="nanda-lightbox-img" id="nandaLightboxImg" src="" alt="" />',
      '  <div class="nanda-lightbox-caption" id="nandaLightboxCaption"></div>',
      '</div>'
    ].join("\n");

    document.body.appendChild(modal);

    var closeBtn = modal.querySelector("#nandaLightboxClose");
    if (closeBtn) {
      closeBtn.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.closeNandaLightbox(true);
      });
    }

    var backdrop = modal.querySelector("#nandaLightboxBackdrop");
    if (backdrop) {
      backdrop.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.closeNandaLightbox(false);
      });
    }
  } else if (modal.parentNode !== document.body) {
    document.body.appendChild(modal);
  }
  return modal;
};

window.openNandaLightbox = function(src, alt) {
  var modal = window.getOrCreateNandaLightbox();
  var img = modal.querySelector("#nandaLightboxImg");
  var caption = modal.querySelector("#nandaLightboxCaption");
  if (!modal || !img) return;

  _lightboxLastOpenedAt = Date.now();
  img.src = src;
  img.alt = alt || "";

  if (caption) {
    if (alt && alt.trim() && alt !== "diagram" && alt !== "image") {
      caption.textContent = alt;
      caption.style.display = "block";
    } else {
      caption.textContent = "";
      caption.style.display = "none";
    }
  }

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  void modal.offsetWidth; // Force layout reflow
  modal.classList.add("nanda-lightbox-modal--visible");
  modal.setAttribute("aria-hidden", "false");
};

window.closeNandaLightbox = function(force) {
  if (!force && Date.now() - _lightboxLastOpenedAt < 300) {
    return; // Guard against closing on the same click event that opened the modal
  }

  var modal = document.getElementById("nandaLightboxModal");
  if (!modal || !modal.classList.contains("nanda-lightbox-modal--visible")) return;

  modal.classList.remove("nanda-lightbox-modal--visible");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  setTimeout(function() {
    if (!modal.classList.contains("nanda-lightbox-modal--visible")) {
      modal.style.display = "none";
      var img = modal.querySelector("#nandaLightboxImg");
      if (img) img.src = "";
    }
  }, 220);
};

function setupImageLightbox() {
  if (window._nandaLightboxAttached) return;
  window._nandaLightboxAttached = true;

  // Use capture phase so no ancestor can stop propagation or prevent default
  document.addEventListener("click", function(e) {
    var el = e.target;
    if (!el) return;

    // Resolve img target (clicked directly on img or on figure container)
    var img = el.tagName === "IMG" ? el : null;
    if (!img && el.closest) {
      var wrap = el.closest(".nanda-figure-image-wrap, .nanda-diagram-container");
      if (wrap) {
        img = wrap.querySelector("img");
      }
    }

    if (!img) return;

    // Never trigger on the modal itself
    if (img.id === "nandaLightboxImg" || img.closest("#nandaLightboxModal")) return;

    // Never trigger on portraits, advisors, speakers, team, logos, social icons
    if (img.closest(".nanda-portrait-img, .nanda-leader-avatar, .nanda-bayarea-leader-img, .nanda-advisor-img, .nanda-logo-roll, .nanda-logo-roll-item, .nanda-marquee-track, .md-header__button, .nanda-header-socials, .nanda-social-square-btn")) {
      return;
    }

    var src = img.getAttribute("src") || "";
    if (
      src.includes("companylogos") ||
      src.includes("words-from-advisors") ||
      src.includes("headshots") ||
      src.includes("advisors") ||
      src.includes("team")
    ) {
      return;
    }

    // Match diagrams and documentation visuals
    var isDiagram = img.closest(".nanda-figure-image-wrap, .nanda-figures-grid, .nanda-diagram-container, .nanda-figure-card, .nanda-roadmap-card, .nanda-zoomable-img, .md-content");

    if (isDiagram) {
      e.preventDefault();
      e.stopPropagation();
      var fullSrc = img.currentSrc || img.src;
      var alt = img.alt || img.getAttribute("title") || "";
      window.openNandaLightbox(fullSrc, alt);
    }
  }, true);
}

// Attach image lightbox immediately at script load
setupImageLightbox();

function setupBayAreaModal() {
  var currentPath = window.location.pathname.replace(/\/$/, "");
  if (currentPath.endsWith("/community/global-chapters/sf-bay-area")) {
    window.toggleBayAreaModal(true, false);
  }

  if (window._nandaBayAreaInitialized) return;
  window._nandaBayAreaInitialized = true;

  document.addEventListener("click", function(e) {
    var trigger = e.target.closest(".nanda-chapter-btn--learn-more");
    if (trigger) {
      e.preventDefault();
      window.toggleBayAreaModal(true, true);
      return;
    }

    var closeBtn = e.target.closest("#nandaBayAreaClose");
    var backdrop = e.target.closest("#nandaBayAreaBackdrop");
    if (closeBtn || backdrop) {
      e.preventDefault();
      window.toggleBayAreaModal(false, true);
    }
  });

  window.addEventListener("popstate", function(e) {
    var modal = document.getElementById("nandaBayAreaModal");
    if (!modal) return;
    var path = window.location.pathname.replace(/\/$/, "");
    if (path.endsWith("/community/global-chapters/sf-bay-area")) {
      window.toggleBayAreaModal(true, false);
    } else {
      window.toggleBayAreaModal(false, false);
      if (typeof window._bayAreaSavedScrollY === "number") {
        var targetY = window._bayAreaSavedScrollY;
        window.scrollTo({ top: targetY, behavior: "instant" });
        requestAnimationFrame(function() {
          window.scrollTo({ top: targetY, behavior: "instant" });
        });
        setTimeout(function() {
          window.scrollTo({ top: targetY, behavior: "instant" });
        }, 60);
        setTimeout(function() {
          window.scrollTo({ top: targetY, behavior: "instant" });
        }, 180);
      }
    }
  });
}

// NANDA Theme Controller (Slate Chip Switch)
window.getNandaTheme = function() {
  var scheme = document.documentElement.getAttribute("data-md-color-scheme") ||
               (document.body ? document.body.getAttribute("data-md-color-scheme") : null) ||
               localStorage.getItem("nanda-color-scheme");
  return scheme === "slate" ? "slate" : "default";
};

window.setNandaTheme = function(scheme) {
  var isDark = scheme === "slate";
  document.documentElement.setAttribute("data-md-color-scheme", scheme);
  if (document.body) {
    document.body.setAttribute("data-md-color-scheme", scheme);
  }
  try {
    localStorage.setItem("nanda-color-scheme", scheme);
    var paletteObj = { index: isDark ? 1 : 0, color: { scheme: scheme } };
    localStorage.setItem("/.__palette", JSON.stringify(paletteObj));
  } catch (e) {}

  var checkbox = document.getElementById("nandaThemeCheckbox");
  if (checkbox) {
    checkbox.checked = isDark;
  }

  var toggleContainer = document.getElementById("nandaThemeToggle");
  if (toggleContainer) {
    toggleContainer.setAttribute("data-state", isDark ? "on" : "off");
    toggleContainer.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    toggleContainer.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }
};

window.handleThemeCheckbox = function(input) {
  var next = input.checked ? "slate" : "default";
  window.setNandaTheme(next);
};

window.toggleNandaTheme = function() {
  var current = window.getNandaTheme();
  var next = current === "slate" ? "default" : "slate";
  window.setNandaTheme(next);
};

function setupThemeController() {
  var current = window.getNandaTheme();
  window.setNandaTheme(current);
}

function setupChapterForm() {
  var form = document.getElementById("nandaChapterForm");
  if (!form || form.dataset.nandaBound === "1") return;
  form.dataset.nandaBound = "1";

  var submitBtn = document.getElementById("nandaChapterSubmit");
  var statusBox = document.getElementById("nandaChapterStatus");

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    var fd = new FormData(form);
    if (fd.get("_honey")) return;

    var name = String(fd.get("name") || "").trim();
    var email = String(fd.get("email") || "").trim();
    var organization = String(fd.get("organization") || "").trim();
    var proposal = String(fd.get("proposal") || "").trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
    }
    if (statusBox) {
      statusBox.hidden = true;
      statusBox.className = "nanda-form-status";
    }

    fetch("https://formsubmit.co/ajax/ankur@agenticnet.org", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: name,
        email: email,
        organization: organization,
        proposal: proposal,
        _url: window.location.href,
        _subject: "New Global Chapter Proposal — " + name + " (" + organization + ")",
        _template: "table"
      })
    })
      .then(function(resp) {
        return resp.json().catch(function() { return {}; }).then(function(data) {
          if (!resp.ok) {
            throw new Error((data && data.message) || ("Request failed: " + resp.status));
          }
          return data;
        });
      })
      .then(function(data) {
        if (data && (data.success === true || data.success === "true")) {
          if (statusBox) {
            statusBox.hidden = false;
            statusBox.className = "nanda-form-status nanda-form-status--ok";
            statusBox.textContent = "Thank you — your chapter proposal has been submitted.";
          }
          form.reset();
        } else {
          var msg = (data && data.message) ? String(data.message) : "Submission could not be confirmed.";
          if (/activation/i.test(msg)) {
            msg = "Form activation email sent to the chapter coordinator's inbox. Please click Activate Form in that email and submit once more.";
          }
          throw new Error(msg);
        }
      })
      .catch(function(err) {
        if (statusBox) {
          statusBox.hidden = false;
          statusBox.className = "nanda-form-status nanda-form-status--err";
          statusBox.textContent = (err && err.message) ? err.message : "Unable to submit automatically right now. Please try again shortly.";
        }
      })
      .finally(function() {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Chapter Proposal";
        }
      });
  });
}

function initNanda() {
  setupThemeController();
  setupSidebarStructure();
  setupSidebarNavigation();
  setupPagePagination();
  setupHeaderSocials();
  setupScrollLockOnDrawer();
  setupBackToTopButton();
  setupExternalLinks();
  setupHeaderScrollFade();
  setupEcosystemModal();
  updateWireTimestamps();
  setupBayAreaModal();
  setupImageLightbox();
  setupChapterForm();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNanda);
} else {
  initNanda();
}

if (typeof document$ !== "undefined") {
  document$.subscribe(initNanda);
}

