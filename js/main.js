import { portfolioData } from "./config/data.js";
import { renderCertifications } from "./components/certifications.js";
import { renderCommandPalette } from "./components/command-palette.js";
import { renderContact, createContactActions } from "./components/contact.js";
import { renderExperience } from "./components/experience.js";
import { renderNavbar } from "./components/navbar.js";
import { renderProfile } from "./components/profile.js";
import { renderProjects } from "./components/projects.js";
import { renderSkills } from "./components/skills.js";
import { el } from "./utils/dom.js";
import { injectStyles } from "./utils/styles.js";

function mountPortfolio() {
  const app = document.querySelector("#app");
  if (!app) throw new Error("Portfolio root element #app was not found.");

  injectStyles();
  const contactActions = createContactActions();
  const commandPalette = renderCommandPalette(contactActions);
  const header = renderNavbar();
  const profile = renderProfile(contactActions.copyEmail);
  const content = el("div", { className: "content-stream" }, [
    renderProjects(),
    renderExperience(),
    renderCertifications(),
    renderSkills(),
    renderContact(contactActions),
  ]);
  const main = el("main", { className: "container content-layout" }, [profile, content]);
  const footer = el("footer", { className: "container site-footer" }, [
    el("p", {}, `© ${new Date().getFullYear()} ${portfolioData.profile.name}`),
    el("p", {}, portfolioData.contact.location),
  ]);

  app.replaceChildren(header, main, footer, contactActions.toast, commandPalette.element);

  const shortcutTargets = ["projects", "experience", "stack", "contact"];
  document.addEventListener("keydown", (event) => {
    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target instanceof HTMLElement && event.target.matches("input, textarea, select")) return;
    const index = Number(event.key) - 1;
    if (!Number.isInteger(index) || index < 0 || index >= shortcutTargets.length) return;
    document.getElementById(shortcutTargets[index])?.scrollIntoView({ behavior: "smooth" });
  });
}

mountPortfolio();
