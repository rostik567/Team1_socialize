/* ==========================================================================
   Socialize - Client-Side Form Validation & Interactive Controls (js/forms.js)
   Handles range slider output updates, past-date checks, checkbox groups,
   required/email/number validation, inline live feedback, and alerts.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* Live output update for range sliders with data-output */
  const sliders = document.querySelectorAll('input[type="range"][data-output]');
  sliders.forEach((slider) => {
    const outputEl = document.getElementById(slider.dataset.output);
    if (outputEl) {
      const formatCurrency = (val) => `$${Number(val).toLocaleString("en-CA")}`;
      outputEl.textContent = formatCurrency(slider.value);
      slider.addEventListener("input", () => {
        outputEl.textContent = formatCurrency(slider.value);
      });
    }
  });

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
      const checkedGroups = new Set();

      fields.forEach((field) => {
        if (field.type === "range") return;

        const label = form.querySelector(`label[for="${field.id}"]`);
        const fieldName = label
          ? label.textContent.replace("*", "").trim()
          : field.name || "Field";

        field.removeAttribute("aria-invalid");

        if (field.type === "checkbox") {
          const groupKey = field.name || field.id;
          if (checkedGroups.has(groupKey)) return;
          checkedGroups.add(groupKey);

          const groupBoxes = form.querySelectorAll(`input[type="checkbox"][name="${field.name}"]`);
          const anyChecked = Array.from(groupBoxes).some((box) => box.checked);
          if (!anyChecked) {
            errors.push("Please select at least one audience option.");
            if (!firstInvalidField && groupBoxes[0]) {
              groupBoxes[0].setAttribute("aria-invalid", "true");
              firstInvalidField = groupBoxes[0];
            }
          }
          return;
        }

        const value = field.value.trim();

        if (field.hasAttribute("required") && !value) {
          errors.push(`${fieldName} is required.`);
          field.setAttribute("aria-invalid", "true");
          if (!firstInvalidField) firstInvalidField = field;
          return;
        }

        if (field.type === "date" && field.hasAttribute("data-no-past") && value) {
          const selectedDate = new Date(`${value}T00:00:00`);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (selectedDate < today) {
            errors.push(`${fieldName} cannot be in the past.`);
            field.setAttribute("aria-invalid", "true");
            if (!firstInvalidField) firstInvalidField = field;
            return;
          }
        }

        if (field.type === "email" && value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value) || field.validity.patternMismatch) {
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
        feedbackEl.className = "form-feedback is-error";
        alert(`Please fix the following before submitting:\n\n${message}`);
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      const successMessage =
        "Thanks! Your details look complete. This site does not store or send form entries yet, so please also email socialize.ca@gmail.com to start the conversation.";
      feedbackEl.textContent = successMessage;
      feedbackEl.className = "form-feedback is-success";
      alert(successMessage);
      form.reset();

      sliders.forEach((slider) => {
        const outputEl = document.getElementById(slider.dataset.output);
        if (outputEl) {
          outputEl.textContent = `$${Number(slider.value).toLocaleString("en-CA")}`;
        }
      });
    });
  });
});
