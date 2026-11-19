import { portfolioData } from "../config/data.js";
import { el, link, sectionHeader } from "../utils/dom.js";

export function renderProjects() {
  const dialogIndex = el("span", { className: "dialog-index" });
  const dialogCategory = el("span", { className: "dialog-category" });
  const dialogTitle = el("h2", { className: "dialog-title", id: "project-dialog-title" });
  const dialogOverview = el("p", { className: "dialog-overview" });
  const dialogDetails = el("div", { className: "dialog-details" });
  const dialogTags = el("div", { className: "dialog-tags" });
  const closeButton = el(
    "button",
    {
      className: "dialog-close",
      type: "button",
      "aria-label": "Close project details",
    },
    "×",
  );
  const dialog = el(
    "dialog",
    { className: "project-dialog", "aria-labelledby": dialogTitle.id },
    el("div", { className: "dialog-inner" }, [
      el("div", { className: "dialog-topline" }, [
        el("div", {}, [dialogIndex, " · ", dialogCategory]),
        closeButton,
      ]),
      dialogTitle,
      dialogOverview,
      dialogDetails,
      dialogTags,
      link(
        "GitHub profile",
        portfolioData.profile.github,
        "dialog-github arrow-link",
        true,
      ),
    ]),
  );

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dialog.close();
  });
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && dialog.open) {
        event.preventDefault();
        dialog.close();
      }
    },
    true,
  );

  let projectTrigger;
  dialog.addEventListener("close", () => projectTrigger?.focus());

  function openProject(project, trigger) {
    projectTrigger = trigger;
    dialogIndex.textContent = project.index;
    dialogCategory.textContent = project.category;
    dialogTitle.textContent = project.title;
    dialogOverview.textContent = project.overview;
    dialogDetails.replaceChildren(
      ...[
        ["Problem", project.problem],
        ["Approach", project.solution],
      ].map(([label, text]) =>
        el("section", { className: "dialog-detail" }, [
          el("h3", {}, label),
          el("p", {}, text),
        ]),
      ),
    );
    dialogTags.replaceChildren(...project.tags.map((tag) => el("span", {}, tag)));
    dialog.showModal();
    closeButton.focus();
  }

  const tabs = el("div", {
    className: "filter-tabs",
    role: "group",
    "aria-label": "Filter projects",
  });
  const list = el("div", { className: "project-list", "aria-live": "polite" });
  const categories = ["All", "Mobile", "Systems & Web"];
  let activeCategory = "All";

  function renderRows() {
    list.replaceChildren(
      ...portfolioData.projects
        .filter((project) => activeCategory === "All" || project.category === activeCategory)
        .map((project) => {
          let row;
          row = el(
            "button",
            {
              className: "project-row",
              type: "button",
              "aria-label": `View details for ${project.title}`,
              onClick: () => openProject(project, row),
            },
            [
              el("span", { className: "project-index" }, project.index),
              el("span", { className: "project-copy" }, [
                el("span", { className: "project-title" }, project.title),
                el("span", { className: "project-description" }, project.description),
              ]),
              el("span", { className: "project-tags", "aria-hidden": "true" }, project.tags.join(" · ")),
              el("span", { className: "project-arrow", "aria-hidden": "true" }, "↗"),
            ],
          );
          return row;
        }),
    );
    tabs.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
    });
  }

  categories.forEach((category) => {
    tabs.append(
      el(
        "button",
        {
          className: "filter-button",
          type: "button",
          dataset: { category },
          "aria-pressed": String(category === activeCategory),
          onClick: () => {
            activeCategory = category;
            renderRows();
          },
        },
        category,
      ),
    );
  });

  renderRows();

  return el(
    "section",
    { className: "section", id: "projects", "aria-label": "Selected projects" },
    [
      sectionHeader("01", "Selected Projects"),
      tabs,
      list,
      dialog,
    ],
  );
}
