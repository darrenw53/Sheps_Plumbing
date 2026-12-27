const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const form = document.querySelector("#quote-form");
const success = document.querySelector("#form-success");
const successSummary = document.querySelector("#success-summary");
const emailRequest = document.querySelector("#email-request");
const resetForm = document.querySelector("#reset-form");

const fields = {
  name: {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    validate(value) {
      if (value.trim().length < 2) {
        return "Enter your name.";
      }
      return "";
    },
  },
  phone: {
    input: document.querySelector("#phone"),
    error: document.querySelector("#phone-error"),
    validate(value) {
      const digits = value.replace(/\D/g, "");
      if (digits.length === 11 && digits.startsWith("1")) {
        return "";
      }
      if (digits.length !== 10) {
        return "Enter a 10-digit phone number.";
      }
      return "";
    },
  },
  service: {
    input: document.querySelector("#service"),
    error: document.querySelector("#service-error"),
    validate(value) {
      if (!value) {
        return "Select the service you need.";
      }
      return "";
    },
  },
  callback: {
    input: document.querySelector("#callback"),
    error: document.querySelector("#callback-error"),
    validate(value) {
      if (!value) {
        return "Select a preferred callback time.";
      }
      return "";
    },
  },
  description: {
    input: document.querySelector("#description"),
    error: document.querySelector("#description-error"),
    validate(value) {
      if (value.trim().length < 10) {
        return "Add a brief description of the plumbing issue.";
      }
      return "";
    },
  },
};

function setNavOpen(isOpen) {
  nav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

navToggle.addEventListener("click", () => {
  setNavOpen(!nav.classList.contains("is-open"));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setNavOpen(false);
  }
});

function showError(field, message) {
  field.input.setAttribute("aria-invalid", message ? "true" : "false");
  field.error.hidden = !message;
  field.error.textContent = message;
}

function validateField(name) {
  const field = fields[name];
  const message = field.validate(field.input.value);
  showError(field, message);
  return !message;
}

Object.keys(fields).forEach((name) => {
  const field = fields[name];
  field.input.addEventListener("blur", () => validateField(name));
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") {
      validateField(name);
    }
  });
});

function formatPhone(value) {
  const digits = value.replace(/\D/g, "").replace(/^1/, "");
  if (digits.length !== 10) {
    return value.trim();
  }
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const names = Object.keys(fields);
  const invalidNames = names.filter((name) => !validateField(name));
  if (invalidNames.length) {
    fields[invalidNames[0]].input.focus();
    return;
  }

  const data = {
    name: fields.name.input.value.trim(),
    phone: formatPhone(fields.phone.input.value),
    service: fields.service.input.value,
    callback: fields.callback.input.value,
    description: fields.description.input.value.trim(),
  };

  successSummary.textContent = `${data.name} asked for a callback at ${data.phone} about ${data.service}. Preferred time: ${data.callback}.`;

  const subject = encodeURIComponent(`Callback request from ${data.name}`);
  const body = encodeURIComponent(
    [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Service needed: ${data.service}`,
      `Preferred callback time: ${data.callback}`,
      "",
      data.description,
    ].join("\n")
  );
  emailRequest.href = `mailto:shepsplumbing@aol.com?subject=${subject}&body=${body}`;

  form.hidden = true;
  success.hidden = false;
  success.focus();
});

resetForm.addEventListener("click", () => {
  form.reset();
  Object.values(fields).forEach((field) => showError(field, ""));
  success.hidden = true;
  form.hidden = false;
  fields.name.input.focus();
});

if (header) {
  header.dataset.ready = "true";
}
