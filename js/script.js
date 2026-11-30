const DATA_URL = "data/portfolio.json";

document.addEventListener("DOMContentLoaded", loadPortfolio);

async function loadPortfolio() {
  const loading = document.getElementById("loading-message");
  const error = document.getElementById("error-message");

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Unable to load portfolio data: ${response.status}`);
    }

    const data = await response.json();
    renderPortfolio(data);
    loading.hidden = true;
    initializeInteractions();
  } catch (err) {
    console.error(err);
    loading.hidden = true;
    error.hidden = false;
  }
}

function renderPortfolio(data) {
  document.title = data.site.title;
  setText("brand", data.site.brand);
  setText("footer-brand", data.footer.brand);
  setText("footer-message", data.footer.message);
  setText("footer-copyright", data.footer.copyright);
  setText("current-year", `· ${new Date().getFullYear()}`);

  renderNavigation(data.site.navigation);
  renderHome(data.home);
  renderAbout(data.about);
  renderInterests(data.about.interests);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderContact(data.contact);
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element && value !== undefined && value !== null) element.textContent = value;
}

function renderNavigation(items) {
  const list = document.getElementById("nav-list");
  list.innerHTML = items.map(item => `
    <li><a href="${safeAttribute(item.link)}">${escapeHTML(item.label)}</a></li>
  `).join("");
}

function renderHome(home) {
  setText("hero-name", home.name);
  setText("hero-title", home.title);
  setText("hero-tagline", home.tagline);
  setText("hero-caption", home.imageCaption);
  setText("hero-button", home.button);

  const image = document.getElementById("hero-image");
  image.src = home.image;
  image.alt = home.imageAlt || "";
  image.addEventListener("error", () => {
    image.hidden = true;
    document.getElementById("portrait-placeholder").hidden = false;
  }, { once: true });
}

function renderAbout(about) {
  setText("about-introduction", about.introduction);
  setText("goals-heading", about.goalsHeading);
  document.getElementById("goals-list").innerHTML = about.goals
    .map(goal => `<li>${escapeHTML(goal)}</li>`).join("");
}

function renderInterests(interests) {
  const icons = ["✳", "◈", "✦", "✎", "◇", "✧"];
  document.getElementById("interest-list").innerHTML = interests.map((interest, index) => `
    <article class="interest-card">
      <span class="interest-number">${String(index + 1).padStart(2, "0")} <span aria-hidden="true">${icons[index % icons.length]}</span></span>
      <h3>${escapeHTML(interest)}</h3>
    </article>
  `).join("");
}

function renderSkills(skills) {
  setText("skills-kicker", skills["skills-heading"]);
  setText("skills-heading", skills.heading);
  setText("skills-description", skills.description);

  document.getElementById("skills-list").innerHTML = skills.categories.map(category => `
    <article class="skill-card">
      <div class="skill-top"><span>${escapeHTML(category.number)}</span><span aria-hidden="true">✳</span></div>
      <h3>${escapeHTML(category.name)}</h3>
      <p>${escapeHTML(category.description)}</p>
      <ul class="skill-tags">${category.items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
    </article>
  `).join("");
}

function renderProjects(projects) {
  setText("projects-kicker", projects["project-heading"]);
  setText("projects-heading", projects.heading);
  setText("projects-description", projects.description);

  const categories = ["all", ...new Set(projects.items.map(project => project.category))];
  const filterContainer = document.getElementById("project-filters");
  filterContainer.innerHTML = categories.map(category => `
    <button class="filter-button ${category === "all" ? "active" : ""}" type="button"
      data-filter="${safeAttribute(category)}" aria-pressed="${category === "all"}">
      ${category === "all" ? "All" : escapeHTML(category)}
    </button>
  `).join("");

  const list = document.getElementById("projects-list");
  list.innerHTML = projects.items.map(project => `
    <article class="project-card" data-category="${safeAttribute(project.category)}">
      <div class="project-image-wrap">
        <img src="${safeAttribute(project.image)}" alt="${safeAttribute(project.imageAlt || project.title)}" loading="lazy">
        <div class="image-fallback" hidden>${escapeHTML(project.title)}</div>
      </div>
      <div class="project-content">
        <span class="project-number">${escapeHTML(project.number)}</span>
        <p class="project-category">${escapeHTML(project.category)}</p>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <ul class="tech-list">${project.technologies.map(tech => `<li>${escapeHTML(tech)}</li>`).join("")}</ul>
        ${project.link ? `<a class="project-link" href="${safeAttribute(project.link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(projects.button)} ↗</a>` : `<span class="project-link">Project overview</span>`}
      </div>
    </article>
  `).join("");

  list.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, { once: true });
  });
  setText("project-count", `(${projects.items.length})`);
}

function renderEducation(education) {
  setText("education-kicker", education["education-heading"]);
  setText("education-heading", education.heading);
  document.getElementById("education-list").innerHTML = education.items.map(item => `
    <article class="education-card">
      <div class="education-year">${escapeHTML(item.year)}</div>
      <div>
        <h3>${escapeHTML(item.institution)}</h3>
        <p class="degree">${escapeHTML(item.degree)} · ${escapeHTML(item.status)}</p>
        <p>${escapeHTML(item.description)}</p>
      </div>
    </article>
  `).join("");
}

function renderContact(contact) {
  setText("contact-kicker", contact["contact-heading"]);
  setText("contact-heading", contact.heading);
  setText("contact-description", contact.description);
  setText("social-heading", contact.socialHeading);

  const emailLink = document.getElementById("email-link");
  emailLink.textContent = `${contact.emailLabel} ↗`;
  if (contact.email) {
    emailLink.href = `mailto:${contact.email}`;
  } else {
    emailLink.href = "#Contact";
    emailLink.addEventListener("click", event => event.preventDefault(), { once: true });
    emailLink.title = "Add your email address in portfolio.json";
  }

  document.getElementById("social-list").innerHTML = contact.socialLinks.map(link => `
    <li>
      ${link.url
        ? `<a href="${safeAttribute(link.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(link.label)}</span><span aria-hidden="true">↗</span></a>`
        : `<span>${escapeHTML(link.label)} <small>(Add profile URL in JSON)</small></span>`}
    </li>
  `).join("");
}

function initializeInteractions() {
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("navigation");

  // Feature 1: mobile navigation menu.
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.addEventListener("click", event => {
    if (event.target.closest("a")) {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  // Feature 2: dark and light theme switch.
  const themeButton = document.getElementById("theme-toggle");
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const dark = document.body.classList.contains("dark-mode");
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  });

  // Feature 3: project category filter.
  document.getElementById("project-filters").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    document.querySelectorAll(".filter-button").forEach(item => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    const selectedCategory = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.hidden = selectedCategory !== "all" && card.dataset.category !== selectedCategory;
    });
  });

  // Feature 4: back-to-top button.
  const topButton = document.getElementById("back-to-top");
  window.addEventListener("scroll", () => {
    topButton.classList.toggle("visible", window.scrollY > 450);
  });
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Feature 5: highlight the navigation item for the visible section.
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".navigation a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function safeAttribute(value) {
  return escapeHTML(value).replace(/`/g, "&#96;");
}
