import { portfolioData } from "../config/data.js";
import { renderEngineeringNotes } from "./engineering-notes.js";
import { createDetailModal } from "./modal.js";
import { el, sectionHeader } from "../utils/dom.js";

export function renderProjects() {
  const modal = createDetailModal();

  function openProject(project, trigger) {
    modal.open(
      {
        eyebrow: `${project.index} · ${project.category}`,
        title: project.title,
        overview: project.overview,
        details: [
          { label: "Problem", value: project.problem },
          { label: "Approach", value: project.solution },
          { label: "Stack", value: project.tags.join(" · ") },
          ...(project.testingNotes
            ? [{ label: "Physical-device testing", value: project.testingNotes }]
            : []),
        ],
        tags: project.tags,
        links: [{ label: "GitHub profile", href: portfolioData.profile.github }],
      },
      trigger,
    );
  }

  const tabs = el("div", {
    className: "filter-tabs",
    role: "group",
    "aria-label": "Filter projects",
  });
  const list = el("div", { className: "project-list", "aria-live": "polite" });
  const skillFilter = el("div", { className: "skill-filter", hidden: true });
  const skillFilterLabel = el("span", { className: "skill-filter-label" });
  const clearSkillFilter = el(
    "button",
    { className: "clear-filter", type: "button" },
    "Clear filter",
  );
  skillFilter.append(skillFilterLabel, clearSkillFilter);
  const categories = ["All", "Mobile", "Systems & Web"];
  let activeCategory = "All";
  let activeSkill = "";
  const skillAliases = {
    "web development": ["web"],
    "responsive ui": ["responsive"],
  };

  function normalizeSkill(value) {
    return value
      .toLocaleLowerCase()
      .replace(/\s*\([^)]*\)/g, "")
      .replace(/\d+$/g, "")
      .trim();
  }

  function isSkillMatch(project) {
    const skill = normalizeSkill(activeSkill);
    const terms = [skill, ...(skillAliases[skill] ?? [])];
    return [...project.tags, project.title, project.description, project.overview].some((value) => {
      const candidate = normalizeSkill(value);
      return terms.some((term) =>
        candidate === term ||
        candidate.startsWith(`${term} `) ||
        term.startsWith(`${candidate} `) ||
        (skillAliases[skill]?.includes(term) && new RegExp(`\\b${term}\\b`).test(candidate)),
      );
    });
  }

  function renderRows() {
    const categoryProjects = portfolioData.projects.filter(
      (project) => activeCategory === "All" || project.category === activeCategory,
    );
    const hasSkillMatches = !activeSkill || categoryProjects.some(isSkillMatch);
    list.replaceChildren(
      ...categoryProjects.map((project) => {
        const matchesSkill = !activeSkill || isSkillMatch(project);
        const isDimmed = activeSkill && hasSkillMatches && !matchesSkill;
        let row;
        row = el(
          "button",
          {
            className: `project-row${activeSkill ? (matchesSkill ? " is-skill-match" : isDimmed ? " is-skill-muted" : "") : ""}`,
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
    skillFilter.hidden = !activeSkill;
    if (activeSkill) {
      skillFilterLabel.textContent = hasSkillMatches
        ? `Projects matching ${activeSkill}`
        : `No matching projects listed for ${activeSkill}`;
    } else {
      skillFilterLabel.textContent = "";
    }
  }

  clearSkillFilter.addEventListener("click", () => {
    activeSkill = "";
    renderRows();
  });
  window.addEventListener("portfolio:skill-filter", (event) => {
    activeSkill = event.detail.skill;
    activeCategory = "All";
    renderRows();
  });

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
      skillFilter,
      list,
      renderEngineeringNotes(),
      modal.element,
    ],
  );
}
