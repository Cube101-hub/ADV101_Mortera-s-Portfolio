import { portfolioData } from "../config/data.js";
import { el, link, sectionHeader } from "../utils/dom.js";

export function createContactActions() {
  const toast = el("div", {
    className: "toast",
    role: "status",
    "aria-live": "polite",
  });
  let timer = 0;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      showToast("Copied to clipboard");
    } catch (error) {
      const temporaryInput = el("textarea", {
        value: portfolioData.profile.email,
        readonly: true,
        "aria-hidden": "true",
        tabindex: "-1",
      });
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.append(temporaryInput);

      let copied = false;
      try {
        temporaryInput.select();
        copied =
          typeof document.execCommand === "function" &&
          document.execCommand("copy");
      } catch (fallbackError) {
        console.error("Clipboard fallback failed.", fallbackError);
      } finally {
        temporaryInput.remove();
      }

      if (copied) {
        showToast("Copied to clipboard");
        return;
      }
      showToast("Clipboard unavailable — use the email link to contact me.");
      console.error("Could not copy the contact email.", error);
    }
  }

  return { copyEmail, showToast, toast };
}

function createField(labelText, name, type, placeholder) {
  const id = `contact-${name}`;
  const input = el(type === "textarea" ? "textarea" : "input", {
    id,
    name,
    type: type === "textarea" ? undefined : type,
    placeholder,
    required: true,
    minLength: type === "textarea" ? 10 : undefined,
    autocomplete: name === "name" ? "name" : name === "email" ? "email" : undefined,
  });
  return el("div", { className: "field" }, [
    el("label", { htmlFor: id }, labelText),
    input,
  ]);
}

export function renderContact({ copyEmail, showToast }) {
  const formStatus = el("p", {
    className: "form-status",
    role: "status",
    "aria-live": "polite",
  });
  const form = el("form", { className: "message-form" });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\nFrom: ${name} (${email})`;
    formStatus.textContent = "Thanks! Your email app is opening with your message ready to send.";
    showToast("Opening email app");
    window.location.href =
      `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  form.append(
    createField("Name", "name", "text", "Your name"),
    createField("Email", "email", "email", "you@example.com"),
    createField("Message", "message", "textarea", "A few words about what you have in mind"),
    el("div", { className: "form-bottom" }, [
      el("button", { className: "send-button", type: "submit" }, "Send message"),
      formStatus,
    ]),
  );

  const copyButton = el(
    "button",
    { className: "copy-button", type: "button", onClick: copyEmail },
    "Copy email",
  );

  return el(
    "section",
    { className: "section", id: "contact", "aria-label": "Contact" },
    [
      sectionHeader("05", "Contact"),
      el("p", { className: "contact-intro" }, "Have something in mind? Let's talk."),
      el("div", { className: "contact-email-row" }, [
        link(
          portfolioData.profile.email,
          `mailto:${portfolioData.profile.email}`,
          "contact-email",
        ),
        copyButton,
      ]),
      form,
    ],
  );
}
