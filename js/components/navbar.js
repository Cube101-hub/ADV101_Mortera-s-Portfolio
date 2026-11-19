import { el, link } from "../utils/dom.js";

export function renderNavbar() {
  const nav = el(
    "nav",
    { className: "nav", id: "primary-navigation", "aria-label": "Main navigation" },
    [
      link("Projects", "#projects", "nav-link"),
      link("Experience", "#experience", "nav-link"),
      link("Stack", "#stack", "nav-link"),
      link("Contact", "#contact", "nav-link"),
    ],
  );

  const menuToggle = el(
    "button",
    {
      className: "menu-toggle",
      type: "button",
      "aria-expanded": "false",
      "aria-label": "Open navigation menu",
      "aria-controls": nav.id,
    },
    el("span", { className: "menu-icon", "aria-hidden": "true" }),
  );

  function setMenuOpen(isOpen) {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    nav.classList.toggle("is-open", isOpen);
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
    setMenuOpen(false);
    menuToggle.focus();
  });

  const logo = link("JM", "#home", "logo");
  logo.setAttribute("aria-label", "Jhames Mortera home");
  logo.append(el("span", { className: "logo-period" }, "."));

  return el(
    "header",
    { className: "topbar" },
    el("div", { className: "container topbar-inner" }, [logo, nav, menuToggle]),
  );
}
