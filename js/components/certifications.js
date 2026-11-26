import { portfolioData } from "../config/data.js";
import { el, link, sectionHeader } from "../utils/dom.js";

export function renderCertifications() {
  const rows = portfolioData.certifications.map((certificate) =>
    el("article", { className: "certification-row" }, [
      el("time", { className: "certification-date" }, certificate.dateIssued),
      el("div", {}, [
        el("div", { className: "certification-heading" }, [
          el("h3", { className: "certification-title" }, certificate.title),
          el("div", { className: "certification-links" }, [
            link(
              "Verify",
              certificate.verifyUrl,
              "certification-verify arrow-link",
              true,
            ),
            link("PDF", certificate.pdfUrl, "certification-pdf", true),
          ]),
        ]),
        el(
          "p",
          { className: "certification-metadata" },
          `${certificate.courseSection} · ${certificate.issuer} · Score ${certificate.score}`,
        ),
      ]),
    ]),
  );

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
    ],
  );
}
