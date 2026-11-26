import { portfolioData } from "../config/data.js";
import { el } from "../utils/dom.js";

export function renderCommandPalette({ copyEmail }) {
  const search = el("input", {
    className: "command-search",
    type: "search",
    placeholder: "Jump to a section or run an action...",
    "aria-label": "Filter commands",
    autocomplete: "off",
  });
  const results = el("div", {
    className: "command-results",
    role: "group",
    "aria-label": "Commands",
  });
  const closeButton = el(
    "button",
    { className: "dialog-close", type: "button", "aria-label": "Close command palette" },
    "×",
  );
  const dialog = el(
    "dialog",
    { className: "command-dialog", "aria-labelledby": "command-title" },
    el("div", { className: "command-inner" }, [
      el("div", { className: "dialog-topline" }, [
        el("h2", { className: "command-title", id: "command-title" }, "Quick actions"),
        closeButton,
      ]),
      search,
      results,
      el("p", { className: "command-hint" }, "Use ↑ ↓ to navigate · Enter to select · Esc to close"),
    ]),
  );

  const commands = [
    ...[
      ["Projects", "projects"],
      ["Leadership & Education", "experience"],
      ["Certifications", "certifications"],
      ["Tech Stack", "stack"],
      ["Contact", "contact"],
    ].map(([label, id]) => ({
      label: `Go to ${label}`,
      keywords: label,
      run: () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
    })),
    {
      label: "Copy email address",
      keywords: "email copy contact",
      run: copyEmail,
    },
    {
      label: "Open resume",
      keywords: "resume cv pdf",
      run: () => window.open(portfolioData.profile.resumeUrl, "_blank", "noopener,noreferrer"),
    },
  ];

  let visibleCommands = commands;
  let activeIndex = 0;
  let returnFocus;

  function runCommand(command) {
    dialog.close();
    command.run();
  }

  function renderResults() {
    const query = search.value.trim().toLocaleLowerCase();
    visibleCommands = commands.filter((command) =>
      `${command.label} ${command.keywords}`.toLocaleLowerCase().includes(query),
    );
    activeIndex = Math.min(activeIndex, Math.max(visibleCommands.length - 1, 0));
    results.replaceChildren(
      ...(visibleCommands.length
        ? visibleCommands.map((command, index) =>
            el(
              "button",
              {
                className: `command-option${index === activeIndex ? " is-active" : ""}`,
                type: "button",
                "aria-current": index === activeIndex ? "true" : undefined,
                onClick: () => runCommand(command),
              },
              command.label,
            ),
          )
        : [el("p", { className: "command-empty" }, "No matching actions.")]),
    );
  }

  function openPalette() {
    returnFocus = document.activeElement;
    search.value = "";
    activeIndex = 0;
    renderResults();
    dialog.showModal();
    search.focus();
  }

  search.addEventListener("input", () => {
    activeIndex = 0;
    renderResults();
  });
  search.addEventListener("keydown", (event) => {
    if (!visibleCommands.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      activeIndex = (activeIndex + direction + visibleCommands.length) % visibleCommands.length;
      renderResults();
    } else if (event.key === "Enter") {
      event.preventDefault();
      runCommand(visibleCommands[activeIndex]);
    }
  });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    dialog.close();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (returnFocus instanceof HTMLElement) returnFocus.focus();
  });
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isEditable =
      target instanceof HTMLElement &&
      (target.isContentEditable || target.matches("input, textarea, select"));

    if (event.key === "Escape" && dialog.open) {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (
      (event.metaKey || event.ctrlKey) &&
      event.key.toLocaleLowerCase() === "k"
    ) {
      event.preventDefault();
      if (dialog.open) dialog.close();
      else openPalette();
      return;
    }
    if (event.key === "/" && !isEditable && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      if (!dialog.open) openPalette();
    }
  });

  return { element: dialog };
}
