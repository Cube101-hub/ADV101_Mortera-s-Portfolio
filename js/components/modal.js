import { el, link } from "../utils/dom.js";

let modalCount = 0;

export function createDetailModal() {
  const titleId = `detail-dialog-title-${++modalCount}`;
  const eyebrow = el("span", { className: "dialog-index" });
  const title = el("h2", { className: "dialog-title", id: titleId });
  const overview = el("p", { className: "dialog-overview" });
  const details = el("div", { className: "dialog-details" });
  const tags = el("div", { className: "dialog-tags" });
  const links = el("div", { className: "dialog-links" });
  let trigger;

  const closeButton = el(
    "button",
    {
      className: "dialog-close",
      type: "button",
      "aria-label": "Close details",
    },
    "×",
  );
  const dialog = el(
    "dialog",
    { className: "detail-dialog", "aria-labelledby": titleId },
    el("div", { className: "dialog-inner" }, [
      el("div", { className: "dialog-topline" }, [eyebrow, closeButton]),
      title,
      overview,
      details,
      tags,
      links,
    ]),
  );

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dialog.close();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => trigger?.focus());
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

  function open(content, opener) {
    trigger = opener;
    eyebrow.textContent = content.eyebrow ?? "";
    title.textContent = content.title;
    overview.textContent = content.overview ?? "";
    overview.hidden = !content.overview;
    details.replaceChildren(
      ...(content.details ?? []).map(({ label, value }) =>
        el("section", { className: "dialog-detail" }, [
          el("h3", {}, label),
          el("p", {}, value),
        ]),
      ),
    );
    tags.replaceChildren(...(content.tags ?? []).map((tag) => el("span", {}, tag)));
    tags.hidden = !content.tags?.length;
    links.replaceChildren(
      ...(content.links ?? []).map(({ label, href }) =>
        link(label, href, "dialog-link arrow-link", true),
      ),
    );
    links.hidden = !content.links?.length;
    dialog.showModal();
    closeButton.focus();
  }

  return { element: dialog, open };
}
