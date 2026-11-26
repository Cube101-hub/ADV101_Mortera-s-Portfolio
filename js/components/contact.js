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
      return true;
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
        return true;
      }
      showToast("Clipboard unavailable — use the email link to contact me.");
      console.error("Could not copy the contact email.", error);
      return false;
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
    minLength: type === "textarea" ? 10 : name === "name" ? 2 : undefined,
    autocomplete: name === "name" ? "name" : name === "email" ? "email" : undefined,
    "aria-describedby": `${id}-error`,
    "aria-invalid": "false",
  });
  return el("div", { className: "field" }, [
    el("label", { htmlFor: id }, labelText),
    input,
    el("span", { className: "field-error", id: `${id}-error`, hidden: true }),
  ]);
}

export function renderContact({ copyEmail, showToast }) {
  const formStatus = el("p", {
    className: "form-status",
    role: "alert",
    "aria-live": "assertive",
  });
  const form = el("form", { className: "message-form", novalidate: true });

  function getError(input) {
    const value = input.value.trim();
    if (!value) return "This field is required.";
    if (input.name === "name" && value.length < 2) {
      return "Please enter at least 2 characters.";
    }
    if (input.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Enter a valid email address.";
    }
    if (input.name === "message" && value.length < 10) {
      return "Please enter at least 10 characters.";
    }
    return "";
  }

  function updateField(input) {
    const error = getError(input);
    const errorMessage = document.getElementById(`${input.id}-error`);
    input.setAttribute("aria-invalid", String(Boolean(error)));
    errorMessage.textContent = error;
    errorMessage.hidden = !error;
    return !error;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.classList.remove("is-error", "is-success");
    const inputs = [...form.querySelectorAll("input, textarea")];
    const invalidInputs = inputs.filter((input) => !updateField(input));
    if (invalidInputs.length) {
      formStatus.textContent = "Please correct the highlighted fields.";
      formStatus.classList.add("is-error");
      invalidInputs[0].focus();
      return;
    }

    const [nameInput, emailInput, messageInput] = inputs;
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\nFrom: ${name} (${email})`;
    formStatus.textContent = "Your email app is opening with your message ready to send.";
    formStatus.classList.add("is-success");
    showToast("Opening email app");
    window.location.href =
      `mailto:${portfolioData.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  form.addEventListener("input", (event) => {
    if (!(event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)) {
      return;
    }
    formStatus.textContent = "";
    formStatus.classList.remove("is-error", "is-success");
    updateField(event.target);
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

  const copyButton = el("button", { className: "copy-button", type: "button" }, "Copy email");
  let copyFeedbackTimer = 0;
  copyButton.addEventListener("click", async () => {
    if (!(await copyEmail())) return;
    copyButton.textContent = "Copied!";
    window.clearTimeout(copyFeedbackTimer);
    copyFeedbackTimer = window.setTimeout(() => {
      copyButton.textContent = "Copy email";
    }, 1800);
  });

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
