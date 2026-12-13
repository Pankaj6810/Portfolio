if (window.lucide) {
  window.lucide.createIcons({ attrs: { "stroke-width": 1.6 } });
}

const roleElement = document.querySelector("#typed-text");
const roles = ["software developer", "product developer", "PHP developer"];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (roleElement && !reducedMotion) {
  let roleIndex = 0;
  let letterIndex = roles[0].length;
  let deleting = true;

  const typeNext = () => {
    const currentRole = roles[roleIndex];
    roleElement.textContent = currentRole.slice(0, letterIndex);

    if (deleting && letterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    } else if (!deleting && letterIndex === roles[roleIndex].length) {
      deleting = true;
      window.setTimeout(typeNext, 1500);
      return;
    }

    letterIndex += deleting ? -1 : 1;
    window.setTimeout(typeNext, deleting ? 45 : 85);
  };

  window.setTimeout(typeNext, 1800);
}

for (const trigger of document.querySelectorAll(".timeline-trigger")) {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".timeline-item");
    const details = item.querySelector(".timeline-details");
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!expanded));
    details.hidden = expanded;
    item.classList.toggle("is-open", !expanded);
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("is-open", !expanded);
});

for (const link of mainNav?.querySelectorAll("a") ?? []) {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
  });
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fields = [
  { input: document.querySelector("#name"), error: document.querySelector("#name-error"), validate: value => value.trim().length >= 2, message: "Please enter at least 2 characters." },
  { input: document.querySelector("#email"), error: document.querySelector("#email-error"), validate: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()), message: "Please enter a valid email address." },
  { input: document.querySelector("#message"), error: document.querySelector("#message-error"), validate: value => value.trim().length >= 10, message: "Please add a little more detail (10 characters minimum)." },
];

for (const field of fields) {
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") {
      const valid = field.validate(field.input.value);
      field.input.setAttribute("aria-invalid", String(!valid));
      field.error.textContent = valid ? "" : field.message;
    }
  });
}

contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  let isValid = true;

  for (const field of fields) {
    const valid = field.validate(field.input.value);
    field.input.setAttribute("aria-invalid", String(!valid));
    field.error.textContent = valid ? "" : field.message;
    if (!valid) isValid = false;
  }

  if (!isValid) {
    formStatus.textContent = "Please check the highlighted fields.";
    fields.find(field => field.input.getAttribute("aria-invalid") === "true")?.input.focus();
    return;
  }

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  formStatus.textContent = "Your email draft is ready to send.";
  window.location.href = `mailto:panchal.pankaj1997@gmail.com?subject=${subject}&body=${body}`;
});

const yearElement = document.querySelector("#year");
if (yearElement) yearElement.textContent = String(new Date().getFullYear());

const revealElements = document.querySelectorAll(".section-kicker, .section-title, .about-copy, .skill-group, .timeline-item, .contact-grid");

if (!reducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(element);
  });
}