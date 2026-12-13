// Edit this array to add or remove portfolio projects
const portfolioProjects = [
  {
    id: "wedo-wonders",
    name: "WE DO Wonders",
    deviceLabel: "Desktop + Mobile",
    problemSolved: "Helped farmers and visitors access practical crop and livestock guidance in one clear place.",
    url: "https://wedo-wonders.netlify.app/"
  },
  {
    id: "plumber-near-you",
    name: "Plumber Near You",
    deviceLabel: "Mobile-First",
    problemSolved: "Made local plumbing services easy to find and contact quickly on a phone.",
    url: "https://plumber-near-y.netlify.app/"
  },
  {
    id: "brand-kit-slot-1",
    name: "Custom Brand & Logo Showcase",
    deviceLabel: "Brand Mockup",
    problemSolved: "Gives small businesses a memorable visual mark and consistent colors across print and web.",
    url: "#contact-section"
  },
  {
    id: "storefront-slot-2",
    name: "Local Product Catalog Concept",
    deviceLabel: "Responsive Grid",
    problemSolved: "Organizes products clearly so customers can browse offerings without confusion.",
    url: "#contact-section"
  }
];

function renderPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  if (!grid) return;

  grid.innerHTML = portfolioProjects
    .map((project) => {
      const isExternal = project.url.startsWith("http");
      const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      const linkLabel = isExternal ? "Visit Live Project →" : "Request Similar Build →";

      return `
        <article class="project-card" data-project-id="${project.id}">
          <div class="device-mockup">
            <div class="device-bar">
              <span>${project.deviceLabel}</span>
              <span>VectorVibe</span>
            </div>
            <div class="device-screen">
              <strong>${project.name}</strong>
            </div>
          </div>
          <div>
            <h3 class="project-title">${project.name}</h3>
            <p class="project-problem">${project.problemSolved}</p>
          </div>
          <a href="${project.url}" class="project-link"${targetAttrs}>${linkLabel}</a>
        </article>
      `;
    })
    .join("");
}

function switchPage(targetPage) {
  const navButtons = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page-view");

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === targetPage);
  });

  pages.forEach((page) => {
    page.classList.toggle("active", page.id === `page-${targetPage}`);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupNavigation() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });

  const brandHomeLink = document.getElementById("brandHomeLink");
  if (brandHomeLink) {
    brandHomeLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchPage("home");
    });
  }

  const jumpToContactBtn = document.getElementById("jumpToContactBtn");
  if (jumpToContactBtn) {
    jumpToContactBtn.addEventListener("click", () => {
      switchPage("about-contact");
      setTimeout(() => {
        document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    });
  }
}

function setupFaq() {
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

function setupHelpDrawer() {
  const drawer = document.getElementById("helpDrawer");
  const openBtn = document.getElementById("openHelpDrawerBtn");
  const closeBtn = document.getElementById("closeHelpDrawerBtn");

  if (!drawer || !openBtn || !closeBtn) return;

  openBtn.addEventListener("click", () => {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });

  closeBtn.addEventListener("click", () => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
  });
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    const subject = encodeURIComponent(`VectorVibe Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:mutugistephen864@gmail.com?subject=${subject}&body=${body}`;

    status.textContent = "Opening your email app addressed to mutugistephen864@gmail.com...";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio();
  setupNavigation();
  setupFaq();
  setupHelpDrawer();
  setupContactForm();

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
