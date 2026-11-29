/* ==========================================================================
   Socialize - Client-Side Form Validation & Feedback (js/forms.js)
   Validates organizer, sponsor, and contact forms using HTML5 constraint checks,
   email/number rules, inline live-region messages, and JavaScript alerts.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const forms = document.querySelectorAll("form.styled-form");

  forms.forEach((form) => {
    const feedbackEl = document.createElement("p");
    feedbackEl.className = "form-feedback";
    feedbackEl.setAttribute("aria-live", "polite");
    form.appendChild(feedbackEl);

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const fields = form.querySelectorAll("input, select, textarea");
      const errors = [];
      let firstInvalidField = null;

      fields.forEach((field) => {
        const label = form.querySelector(`label[for="${field.id}"]`);
        const fieldName = label
          ? label.textContent.replace("*", "").trim()
          : field.name || "Field";
        const value = field.value.trim();

        field.removeAttribute("aria-invalid");

        if (field.hasAttribute("required") && !value) {
          errors.push(`${fieldName} is required.`);
          field.setAttribute("aria-invalid", "true");
          if (!firstInvalidField) firstInvalidField = field;
          return;
        }

        if (field.type === "email" && value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) {
            errors.push(`Please enter a valid email address for ${fieldName}.`);
            field.setAttribute("aria-invalid", "true");
            if (!firstInvalidField) firstInvalidField = field;
            return;
          }
        }

        if (field.type === "number" && value) {
          const num = Number(value);
          const min = field.min ? Number(field.min) : -Infinity;
          const max = field.max ? Number(field.max) : Infinity;
          if (Number.isNaN(num) || num < min || num > max) {
            errors.push(`${fieldName} must be between ${min} and ${max}.`);
            field.setAttribute("aria-invalid", "true");
            if (!firstInvalidField) firstInvalidField = field;
          }
        }
      });

      if (errors.length > 0) {
        const message = errors.join("\n");
        feedbackEl.textContent = errors.join(" ");
        feedbackEl.style.color = "#7A1026";
        alert(`Please fix the following before submitting:\n\n${message}`);
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      const successMessage =
        "Thank you! Your submission has been validated and prepared for the Socialize (Enactus TRU) team.";
      feedbackEl.textContent = successMessage;
      feedbackEl.style.color = "#0B2444";
      alert(successMessage);
      form.reset();
    });
  });
});
