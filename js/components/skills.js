import { portfolioData } from "../config/data.js";
import { el, sectionHeader } from "../utils/dom.js";

export function renderSkills() {
  const rows = portfolioData.skills.map((group) =>
    el("div", { className: "stack-row" }, [
      el("h3", { className: "stack-label" }, group.label),
      el("p", { className: "stack-values" }, group.values.join(", ")),
    ]),
  );

  return el(
    "section",
    { className: "section", id: "stack", "aria-label": "Technology stack" },
    [
      sectionHeader("03", "Tech Stack"),
      el("div", { className: "stack-list" }, rows),
    ],
  );
}
