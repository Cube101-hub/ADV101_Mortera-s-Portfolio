import { portfolioData } from "../config/data.js";
import { el, link } from "../utils/dom.js";

export function renderProfile(copyEmail) {
  const { profile } = portfolioData;

  const localTime = el("time", {
    className: "local-time",
    title: "Local time in Davao City",
  });

  function updateLocalTime() {
    const now = new Date();
    const time = new Intl.DateTimeFormat("en-PH", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(now);
    localTime.dateTime = time;
    localTime.textContent = `Davao City · PH ${time}`;
  }

  updateLocalTime();
  window.setInterval(updateLocalTime, 30_000);

  const portrait = el("figure", { className: "portrait" }, [
    el("img", {
      src: profile.photo,
      alt: `${profile.name} by the sea in Davao`,
      width: 768,
      height: 1024,
      loading: "eager",
    }),
    el("figcaption", { className: "portrait-caption" }, "JM · PROFILE"),
    el("span", { className: "portrait-accent", "aria-hidden": "true" }),
  ]);

  return el(
    "aside",
    { className: "profile-sidebar", id: "home", "aria-labelledby": "profile-title" },
    [
      portrait,
      el("p", { className: "status-line" }, [
        el("span", { className: "status-dot", "aria-hidden": "true" }),
        profile.status,
      ]),
      el("h1", { id: "profile-title" }, profile.name),
      el("p", { className: "profile-role" }, profile.role),
      el("p", { className: "profile-location" }, profile.location),
      localTime,
      el("p", { className: "profile-bio" }, profile.bio),
      el("p", { className: "profile-focus" }, [
        el("span", { className: "profile-focus-label" }, "Currently focusing on "),
        profile.currentFocus,
      ]),
      el("p", { className: "profile-background" }, [
        el("span", { className: "profile-focus-label" }, "Outside class "),
        profile.personalBackground,
      ]),
      el("div", { className: "profile-actions" }, [
        link("Get in Touch", "#contact", "primary-link"),
      ]),
      el("div", { className: "profile-links" }, [
        link("GitHub", profile.github, "text-link arrow-link", true),
        link("Website", profile.website, "text-link arrow-link", true),
        link("Resume", profile.resumeUrl, "text-link arrow-link", true),
        el(
          "button",
          {
            className: "copy-button text-link arrow-link",
            type: "button",
            onClick: copyEmail,
          },
          "Copy Email",
        ),
      ]),
    ],
  );
}
