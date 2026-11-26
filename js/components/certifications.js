import { portfolioData } from "../config/data.js";
import { createDetailModal } from "./modal.js";
import { el, sectionHeader } from "../utils/dom.js";

export function renderCertifications() {
  const modal = createDetailModal();
  const rows = portfolioData.certifications.map((certificate) => {
    let trigger;
    trigger = el(
      "button",
      {
        className: "certification-trigger",
        type: "button",
        "aria-label": `View details for ${certificate.title}`,
        onClick: () =>
          modal.open(
            {
              eyebrow: certificate.issuer,
              title: certificate.title,
              overview: `${certificate.courseSection} · ${certificate.issuer}`,
              details: [
                { label: "Date issued", value: certificate.dateIssued },
                { label: "Score", value: certificate.score },
                { label: "Course & section", value: certificate.courseSection },
                {
                  label: "Highlights",
                  value: "Completed CodeChum's C++ Programming 1 course.",
                },
              ],
              links: [
                { label: "Verify certificate", href: certificate.verifyUrl },
                { label: "View certificate PDF", href: certificate.pdfUrl },
              ],
            },
            trigger,
          ),
      },
      [
        el("time", { className: "certification-date" }, certificate.dateIssued),
        el("span", { className: "certification-copy" }, [
          el("span", { className: "certification-title" }, certificate.title),
          el(
            "span",
            { className: "certification-metadata" },
            `${certificate.courseSection} · ${certificate.issuer} · Score ${certificate.score}`,
          ),
        ]),
        el("span", { className: "project-arrow", "aria-hidden": "true" }, "↗"),
      ],
    );
    return trigger;
  });

  return el(
    "section",
    {
      className: "section",
      id: "certifications",
      "aria-label": "Certifications",
    },
    [
      sectionHeader("03", "Certifications"),
      el("div", { className: "certification-list" }, rows),
      modal.element,
    ],
  );
}
