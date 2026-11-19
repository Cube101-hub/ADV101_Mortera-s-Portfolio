const portfolio = {
  profile: {
    name: "Jhames Lawrence V. Mortera",
    email: "jaaamesmortera@gmail.com",
    github: "https://github.com/Cube101-hub",
    location: "Davao City, Philippines",
    bio: "Second-year Bachelor of Science in Information Technology student at Holy Cross of Davao College. I build practical Android and web applications with clean architecture and straightforward, user-focused design.",
  },
  projects: [
    {
      title: "Android App with Firebase Authentication",
      category: "Mobile",
      description:
        "An Android application exploring Firebase Authentication and secure, straightforward sign-in flows.",
      tags: ["Java", "Android Studio", "Firebase"],
    },
    {
      title: "Student Organization Directory & Branding for HCDC Arnis Team",
      category: "Web / C++",
      description:
        "A web-based directory concept and visual identity for the HCDC Arnis Team.",
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "C++ Console & Algorithm Project",
      category: "Web / C++",
      description:
        "A placeholder for console-based coursework focused on algorithms and data structures.",
      tags: ["C++", "Data Structures"],
    },
  ],
  skills: {
    Languages: ["Java", "C++", "HTML5", "CSS3", "JavaScript"],
    Platforms: ["Android Studio", "Web Development"],
    "Backend & Tools": ["Firebase", "Git", "GitHub"],
  },
  experience: [
    {
      role: "Club President",
      organization: "HCDC Arnis Team, Holy Cross of Davao College",
      dates: "2026 – Present",
    },
    {
      role: "BS in Information Technology",
      organization: "Holy Cross of Davao College",
      dates: "2025 – Present",
      detail: "2nd Year",
    },
  ],
};

const styles = `
  :root {
    color-scheme: dark;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    --background: #09090b;
    --surface: #121215;
    --border: #242429;
    --text: #ffffff;
    --muted: #a1a1aa;
    --accent: #dc2626;
    --accent-hover: #ef4444;
    --mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    min-width: 320px;
    margin: 0;
    background: var(--background);
    color: var(--text);
    line-height: 1.65;
  }

  button,
  input,
  textarea {
    font: inherit;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 2px solid var(--accent-hover);
    outline-offset: 4px;
  }

  button {
    color: inherit;
  }

  .container {
    width: min(100% - 40px, 960px);
    margin-inline: auto;
  }

  .site-header {
    position: sticky;
    z-index: 5;
    top: 0;
    border-bottom: 1px solid rgb(36 36 41 / 78%);
    background: rgb(9 9 11 / 88%);
    backdrop-filter: blur(16px);
  }

  .nav-inner {
    display: flex;
    min-height: 72px;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .logo {
    font-size: 1.35rem;
    font-weight: 750;
    letter-spacing: -0.07em;
  }

  .logo-dot {
    color: var(--accent);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: clamp(18px, 3vw, 32px);
  }

  .nav-links a,
  .text-link {
    color: var(--muted);
    font-size: 0.9rem;
    transition: color 160ms ease;
  }

  .nav-links a:hover,
  .text-link:hover {
    color: var(--text);
  }

  .menu-toggle {
    display: none;
    width: 42px;
    height: 42px;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    cursor: pointer;
  }

  .menu-icon,
  .menu-icon::before,
  .menu-icon::after {
    display: block;
    width: 17px;
    height: 2px;
    border-radius: 2px;
    background: var(--text);
  }

  .menu-icon {
    position: relative;
  }

  .menu-icon::before,
  .menu-icon::after {
    position: absolute;
    left: 0;
    content: "";
  }

  .menu-icon::before {
    top: -6px;
  }

  .menu-icon::after {
    top: 6px;
  }

  main {
    overflow: hidden;
  }

  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(220px, 0.7fr);
    align-items: center;
    gap: clamp(32px, 6vw, 64px);
    min-height: 490px;
    align-content: center;
    padding-block: 96px 88px;
  }

  .hero-content {
    min-width: 0;
  }

  .hero-portrait {
    position: relative;
    width: 100%;
    max-width: 300px;
    height: 370px;
    justify-self: end;
    margin: 0;
    padding: 8px;
    overflow: hidden;
    border: 1px solid #3b2529;
    border-radius: 12px;
    background: var(--surface);
    box-shadow: 0 20px 50px rgb(0 0 0 / 35%), 0 0 0 5px rgb(220 38 38 / 7%);
  }

  .hero-portrait::after {
    position: absolute;
    inset: 8px;
    border: 1px solid rgb(255 255 255 / 8%);
    border-radius: 7px;
    content: "";
    pointer-events: none;
  }

  .hero-portrait img {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 7px;
    object-fit: cover;
    object-position: center 35%;
  }

  .eyebrow {
    margin: 0 0 20px;
    color: var(--accent-hover);
    font-family: var(--mono);
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }

  h1,
  h2,
  h3,
  p {
    margin-top: 0;
  }

  h1 {
    max-width: 780px;
    margin-bottom: 20px;
    font-size: clamp(2.6rem, 8vw, 5rem);
    font-weight: 700;
    letter-spacing: -0.075em;
    line-height: 1.04;
  }

  .hero-copy {
    max-width: 670px;
    margin-bottom: 30px;
    color: var(--muted);
    font-size: clamp(1rem, 2vw, 1.12rem);
  }

  .button-row,
  .social-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .button {
    display: inline-flex;
    min-height: 46px;
    align-items: center;
    justify-content: center;
    padding: 10px 17px;
    border: 1px solid transparent;
    border-radius: 7px;
    font-size: 0.9rem;
    font-weight: 650;
    transition: background 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ease;
    cursor: pointer;
  }

  .button:hover {
    transform: translateY(-1px);
  }

  .button-primary {
    background: var(--accent);
    color: #fff;
  }

  .button-primary:hover {
    background: var(--accent-hover);
  }

  .button-outline {
    border-color: #3a3a40;
    background: transparent;
    color: #e4e4e7;
  }

  .button-outline:hover {
    border-color: #71717a;
    background: #18181b;
  }

  .social-links {
    margin-top: 26px;
    gap: 20px;
  }

  .social-links a {
    color: var(--muted);
    font-size: 0.88rem;
    transition: color 160ms ease;
  }

  .social-links a:hover {
    color: var(--accent-hover);
  }

  .section {
    padding-block: 68px;
    border-top: 1px solid var(--border);
  }

  .section-heading {
    margin-bottom: 8px;
    font-size: clamp(1.7rem, 4vw, 2rem);
    font-weight: 650;
    letter-spacing: -0.05em;
  }

  .section-intro {
    margin-bottom: 28px;
    color: var(--muted);
    font-size: 0.96rem;
  }

  .filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 22px;
  }

  .filter-button {
    min-height: 36px;
    padding: 7px 12px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: transparent;
    color: var(--muted);
    font-size: 0.83rem;
    cursor: pointer;
    transition: color 150ms ease, border-color 150ms ease, background 150ms ease;
  }

  .filter-button:hover {
    border-color: #52525b;
    color: var(--text);
  }

  .filter-button[aria-pressed="true"] {
    border-color: var(--accent);
    background: rgb(220 38 38 / 10%);
    color: #ff6b72;
  }

  .project-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .project-card,
  .skill-group,
  .contact-card,
  .contact-form {
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--surface);
  }

  .project-card {
    display: flex;
    min-height: 206px;
    flex-direction: column;
    padding: 22px;
  }

  .project-category {
    margin-bottom: 11px;
    color: var(--accent-hover);
    font-family: var(--mono);
    font-size: 0.7rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  .project-card h3 {
    margin-bottom: 9px;
    font-size: 1rem;
    font-weight: 620;
    letter-spacing: -0.02em;
    line-height: 1.45;
  }

  .project-card p {
    margin-bottom: 20px;
    color: var(--muted);
    font-size: 0.87rem;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin: auto 0 0;
    padding: 0;
    list-style: none;
  }

  .tag-list li {
    padding: 3px 8px;
    border: 1px solid #2a2a30;
    border-radius: 4px;
    color: #c4c4cc;
    font-family: var(--mono);
    font-size: 0.68rem;
  }

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
    margin-top: 24px;
  }

  .skill-group {
    padding: 20px;
  }

  .skill-group h3 {
    margin-bottom: 15px;
    color: var(--text);
    font-size: 0.9rem;
    font-weight: 600;
  }

  .skill-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .skill-list span {
    padding: 5px 9px;
    border-radius: 5px;
    background: #1b1b20;
    color: #b7b7c0;
    font-size: 0.78rem;
  }

  .timeline {
    display: grid;
    gap: 14px;
    margin-top: 25px;
  }

  .timeline-item {
    padding: 4px 0 4px 20px;
    border-left: 2px solid var(--accent);
  }

  .timeline-dates {
    margin-bottom: 5px;
    color: var(--accent-hover);
    font-family: var(--mono);
    font-size: 0.74rem;
  }

  .timeline-item h3 {
    margin-bottom: 4px;
    font-size: 1rem;
    font-weight: 620;
  }

  .timeline-item p {
    margin-bottom: 0;
    color: var(--muted);
    font-size: 0.88rem;
  }

  .timeline-item .timeline-detail {
    margin-top: 3px;
    color: #777780;
    font-size: 0.8rem;
  }

  .contact-layout {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: 16px;
    margin-top: 24px;
  }

  .contact-card,
  .contact-form {
    padding: 22px;
  }

  .contact-card h3 {
    margin-bottom: 6px;
    font-size: 1rem;
  }

  .contact-card p {
    margin-bottom: 20px;
    color: var(--muted);
    font-size: 0.88rem;
  }

  .email-address {
    display: block;
    overflow-wrap: anywhere;
    margin-bottom: 15px;
    color: #e4e4e7;
    font-family: var(--mono);
    font-size: 0.81rem;
  }

  .copy-button {
    min-height: 38px;
    padding: 7px 11px;
    font-size: 0.82rem;
  }

  .contact-form {
    display: grid;
    gap: 14px;
  }

  .field {
    display: grid;
    gap: 6px;
  }

  .field label {
    color: #dedee3;
    font-size: 0.8rem;
    font-weight: 550;
  }

  .field input,
  .field textarea {
    width: 100%;
    border: 1px solid #303036;
    border-radius: 6px;
    background: #0c0c0f;
    color: var(--text);
    font-size: 0.88rem;
  }

  .field input {
    min-height: 41px;
    padding: 8px 10px;
  }

  .field textarea {
    min-height: 104px;
    padding: 9px 10px;
    resize: vertical;
  }

  .field input::placeholder,
  .field textarea::placeholder {
    color: #71717a;
  }

  .form-status,
  .copy-status {
    min-height: 1.4em;
    margin: 0;
    color: #fca5a5;
    font-size: 0.82rem;
  }

  .form-note {
    margin: -4px 0 0;
    color: #777780;
    font-size: 0.76rem;
  }

  .site-footer {
    display: flex;
    min-height: 78px;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    border-top: 1px solid var(--border);
    color: #777780;
    font-size: 0.8rem;
  }

  .site-footer p {
    margin: 0;
  }

  .footer-top {
    color: #a1a1aa;
  }

  @media (max-width: 700px) {
    .menu-toggle {
      display: inline-flex;
    }

    .nav-links {
      position: absolute;
      top: calc(100% + 1px);
      right: 0;
      left: 0;
      display: none;
      align-items: stretch;
      gap: 0;
      padding: 8px 20px 14px;
      border-bottom: 1px solid var(--border);
      background: #09090b;
    }

    .nav-links.is-open {
      display: grid;
    }

    .nav-links a {
      padding: 11px 0;
    }

    .hero {
      min-height: 0;
      grid-template-columns: 1fr;
      padding-block: 82px 72px;
    }

    .hero-portrait {
      width: min(100%, 340px);
      height: 390px;
      justify-self: start;
    }

    .skills-grid {
      grid-template-columns: 1fr 1fr;
    }

    .contact-layout {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 520px) {
    .container {
      width: min(100% - 32px, 960px);
    }

    .section {
      padding-block: 52px;
    }

    .project-grid,
    .skills-grid {
      grid-template-columns: 1fr;
    }

    .project-card {
      min-height: 0;
    }

    .site-footer {
      align-items: flex-start;
      flex-direction: column;
      justify-content: center;
      padding-block: 18px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createLink(label, href, className, external = false) {
  const link = createElement("a", className, label);
  link.href = href;
  if (external) {
    link.target = "_blank";
    link.rel = "noreferrer";
  }
  return link;
}

function buildProjectCard(project) {
  const card = createElement("article", "project-card");
  card.append(
    createElement("span", "project-category", project.category),
    createElement("h3", "", project.title),
    createElement("p", "", project.description),
  );
  const tags = createElement("ul", "tag-list");
  project.tags.forEach((tag) => tags.append(createElement("li", "", tag)));
  card.append(tags);
  return card;
}

function mountPortfolio() {
  const app = document.querySelector("#app");
  if (!app) {
    throw new Error("Portfolio root element #app was not found.");
  }

  const stylesheet = document.createElement("style");
  stylesheet.textContent = styles;
  document.head.append(stylesheet);

  const page = createElement("div", "page");
  const header = createElement("header", "site-header");
  const navInner = createElement("div", "container nav-inner");
  const logo = createElement("a", "logo", "JM");
  logo.href = "#home";
  logo.setAttribute("aria-label", "Jhames Mortera home");
  logo.append(createElement("span", "logo-dot", "."));

  const menuToggle = createElement("button", "menu-toggle");
  menuToggle.type = "button";
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-controls", "primary-navigation");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuToggle.append(createElement("span", "menu-icon"));

  const nav = createElement("nav", "nav-links");
  nav.id = "primary-navigation";
  nav.setAttribute("aria-label", "Main navigation");
  [
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ].forEach(([label, href]) => nav.append(createLink(label, href)));
  navInner.append(logo, menuToggle, nav);
  header.append(navInner);

  const main = createElement("main");
  const hero = createElement("section", "container hero");
  hero.id = "home";
  const heroContent = createElement("div", "hero-content");
  heroContent.append(
    createElement("p", "eyebrow", "BSIT STUDENT & DEVELOPER"),
    createElement("h1", "", portfolio.profile.name),
    createElement("p", "hero-copy", portfolio.profile.bio),
  );
  const heroButtons = createElement("div", "button-row");
  heroButtons.append(
    createLink("View Projects", "#projects", "button button-primary"),
    createLink("Contact Me", "#contact", "button button-outline"),
  );
  heroContent.append(heroButtons);
  const socialLinks = createElement("div", "social-links");
  socialLinks.append(
    createLink("GitHub ↗", portfolio.profile.github, "", true),
    createLink("Email ↗", `mailto:${portfolio.profile.email}`),
  );
  heroContent.append(socialLinks);
  const portrait = createElement("figure", "hero-portrait");
  const portraitImage = createElement("img");
  portraitImage.src = "assets/profile.jpg";
  portraitImage.alt = "Jhames Lawrence V. Mortera by the sea in Davao";
  portraitImage.width = 768;
  portraitImage.height = 1024;
  portraitImage.loading = "eager";
  portrait.append(portraitImage);
  hero.append(heroContent, portrait);

  const projectsSection = createElement("section", "container section");
  projectsSection.id = "projects";
  projectsSection.append(
    createElement("h2", "section-heading", "Projects"),
    createElement("p", "section-intro", "A selection of coursework and personal projects."),
  );
  const filterRow = createElement("div", "filter-row");
  filterRow.setAttribute("role", "group");
  filterRow.setAttribute("aria-label", "Filter projects by category");
  const projectGrid = createElement("div", "project-grid");
  projectGrid.setAttribute("aria-live", "polite");

  const filterLabels = ["All", "Mobile", "Web / C++"];
  function renderProjects(filter = "All") {
    projectGrid.replaceChildren(
      ...portfolio.projects
        .filter((project) => filter === "All" || project.category === filter)
        .map(buildProjectCard),
    );
    filterRow.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });
  }

  filterLabels.forEach((label) => {
    const button = createElement("button", "filter-button", label);
    button.type = "button";
    button.dataset.filter = label;
    button.setAttribute("aria-pressed", String(label === "All"));
    button.addEventListener("click", () => renderProjects(label));
    filterRow.append(button);
  });
  projectsSection.append(filterRow, projectGrid);
  renderProjects();

  const skillsSection = createElement("section", "container section");
  skillsSection.id = "skills";
  skillsSection.append(
    createElement("h2", "section-heading", "Skills"),
    createElement("p", "section-intro", "Tools and technologies I work with."),
  );
  const skillsGrid = createElement("div", "skills-grid");
  Object.entries(portfolio.skills).forEach(([groupName, skills]) => {
    const group = createElement("article", "skill-group");
    group.append(createElement("h3", "", groupName));
    const list = createElement("div", "skill-list");
    skills.forEach((skill) => list.append(createElement("span", "", skill)));
    group.append(list);
    skillsGrid.append(group);
  });
  skillsSection.append(skillsGrid);

  const experienceSection = createElement("section", "container section");
  experienceSection.id = "experience";
  experienceSection.append(
    createElement("h2", "section-heading", "Experience & Education"),
    createElement("p", "section-intro", "Leadership and learning, side by side."),
  );
  const timeline = createElement("div", "timeline");
  portfolio.experience.forEach((item) => {
    const entry = createElement("article", "timeline-item");
    entry.append(
      createElement("p", "timeline-dates", item.dates),
      createElement("h3", "", item.role),
      createElement("p", "", item.organization),
    );
    if (item.detail) entry.append(createElement("p", "timeline-detail", item.detail));
    timeline.append(entry);
  });
  experienceSection.append(timeline);

  const contactSection = createElement("section", "container section");
  contactSection.id = "contact";
  contactSection.append(
    createElement("h2", "section-heading", "Get in touch"),
    createElement("p", "section-intro", "Have a project or opportunity in mind? Send me a note."),
  );
  const contactLayout = createElement("div", "contact-layout");
  const contactCard = createElement("aside", "contact-card");
  contactCard.append(
    createElement("h3", "", "Contact details"),
    createElement("p", "", portfolio.profile.location),
  );
  const emailLink = createLink(portfolio.profile.email, `mailto:${portfolio.profile.email}`, "email-address");
  const copyButton = createElement("button", "button button-outline copy-button", "Copy Email");
  copyButton.type = "button";
  const copyStatus = createElement("p", "copy-status");
  copyStatus.setAttribute("role", "status");
  contactCard.append(emailLink, copyButton, copyStatus);

  const contactForm = createElement("form", "contact-form");
  const nameInput = createElement("input");
  nameInput.id = "contact-name";
  nameInput.name = "name";
  nameInput.type = "text";
  nameInput.autocomplete = "name";
  nameInput.placeholder = "Your name";
  nameInput.required = true;
  const emailInput = createElement("input");
  emailInput.id = "contact-email";
  emailInput.name = "email";
  emailInput.type = "email";
  emailInput.autocomplete = "email";
  emailInput.placeholder = "you@example.com";
  emailInput.required = true;
  const messageInput = createElement("textarea");
  messageInput.id = "contact-message";
  messageInput.name = "message";
  messageInput.placeholder = "How can I help?";
  messageInput.required = true;
  messageInput.minLength = 10;

  [
    ["Your name", nameInput],
    ["Your email", emailInput],
    ["Message", messageInput],
  ].forEach(([labelText, input]) => {
    const field = createElement("div", "field");
    const label = createElement("label", "", labelText);
    label.htmlFor = input.id;
    field.append(label, input);
    contactForm.append(field);
  });
  const formStatus = createElement("p", "form-status");
  formStatus.setAttribute("role", "status");
  formStatus.setAttribute("aria-live", "polite");
  const submitButton = createElement("button", "button button-primary", "Prepare Email");
  submitButton.type = "submit";
  contactForm.append(
    createElement("p", "form-note", "Your email app will open with the message ready to send."),
    submitButton,
    formStatus,
  );
  contactLayout.append(contactCard, contactForm);
  contactSection.append(contactLayout);

  const footer = createElement("footer", "container site-footer");
  footer.append(
    createElement("p", "", `© ${new Date().getFullYear()} ${portfolio.profile.name}`),
    createLink("Back to top ↑", "#home", "footer-top"),
  );
  main.append(hero, projectsSection, skillsSection, experienceSection, contactSection);
  page.append(header, main, footer);
  app.replaceChildren(page);

  function setMenuOpen(isOpen) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    nav.classList.toggle("is-open", isOpen);
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  let copyResetTimer;
  copyButton.addEventListener("click", async () => {
    copyStatus.textContent = "";
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      copyButton.textContent = "Copied!";
      copyStatus.textContent = "Email address copied to clipboard.";
      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        copyButton.textContent = "Copy Email";
      }, 2000);
    } catch (error) {
      copyStatus.textContent = "Could not access the clipboard. Select the email address above to copy it.";
      console.error("Unable to copy the contact email.", error);
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    if (!contactForm.reportValidity()) return;

    const subject = `Portfolio message from ${nameInput.value.trim()}`;
    const body = `${messageInput.value.trim()}\n\nFrom: ${nameInput.value.trim()} (${emailInput.value.trim()})`;
    const mailto = `mailto:${portfolio.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formStatus.textContent = "Your email app is opening with your message ready to send.";
    window.location.href = mailto;
  });
}

mountPortfolio();
