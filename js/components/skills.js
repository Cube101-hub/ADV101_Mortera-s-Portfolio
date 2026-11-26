import { portfolioData } from "../config/data.js";
import { el, sectionHeader } from "../utils/dom.js";

export function renderSkills() {
  const rows = portfolioData.skills.map((group) =>
    el("div", { className: "stack-row" }, [
      el("h3", { className: "stack-label" }, group.label),
      el(
        "div",
        { className: "stack-values" },
        group.values.map((skill) =>
          el(
            "button",
            {
              className: "skill-chip",
              type: "button",
              onClick: () =>
                window.dispatchEvent(
                  new CustomEvent("portfolio:skill-filter", {
                    detail: { skill },
                  }),
                ),
            },
            skill,
          ),
        ),
      ),
    ]),
  );

  return el(
    "section",
    { className: "section", id: "stack", "aria-label": "Technology stack" },
    [
      sectionHeader("04", "Tech Stack"),
      el("div", { className: "stack-list" }, rows),
    ],
  );
}
