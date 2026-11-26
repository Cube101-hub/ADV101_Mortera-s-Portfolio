import { portfolioData } from "../config/data.js";
import { el } from "../utils/dom.js";

export function renderEngineeringNotes() {
  const { engineeringNotes } = portfolioData;

  return el(
    "details",
    { className: "engineering-notes" },
    [
      el("summary", { className: "engineering-summary" }, "Engineering & Architecture Notes"),
      el("p", { className: "engineering-intro" }, engineeringNotes.summary),
      el(
        "div",
        { className: "engineering-points" },
        engineeringNotes.points.map((point) =>
          el("article", { className: "engineering-point" }, [
            el("h3", { className: "engineering-point-title" }, point.label),
            el("p", { className: "engineering-point-detail" }, point.detail),
          ]),
        ),
      ),
    ],
  );
}
