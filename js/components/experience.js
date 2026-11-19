import { portfolioData } from "../config/data.js";
import { el, sectionHeader } from "../utils/dom.js";

export function renderExperience() {
  const rows = portfolioData.experience.map((item) =>
    el("article", { className: "experience-row" }, [
      el("time", { className: "experience-date" }, item.dates),
      el("div", {}, [
        el("h3", { className: "experience-title" }, item.title),
        el("p", { className: "experience-institution" }, item.institution),
        el("p", { className: "experience-impact" }, item.impact),
      ]),
    ]),
  );

  return el(
    "section",
    { className: "section", id: "experience", "aria-label": "Leadership and education" },
    [
      sectionHeader("02", "Leadership & Education"),
      el("div", { className: "experience-list" }, rows),
    ],
  );
}
