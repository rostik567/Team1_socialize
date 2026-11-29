/* ==========================================================================
   Socialize - Client-Side Form Validation (js/forms.js)
   Validates required fields on organizer, sponsor, and contact forms and
   displays accessible live-region feedback (no backend submission).
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const forms = document.querySelectorAll("form.styled-form");

  forms.forEach(function (form) {
    // Create or reuse a live-region status container for screen readers & users
    let feedbackEl = form.querySelector(".form-feedback");
    if (!feedbackEl) {
      feedbackEl = document.createElement("div");
      feedbackEl.className = "form-feedback";
      feedbackEl.setAttribute("role", "status");
      feedbackEl.setAttribute("aria-live", "polite");
      form.appendChild(feedbackEl);
    }

    form.addEventListener("submit", function (event) {
      // Prevent native page reload since this project runs client-side only
      event.preventDefault();

      const requiredFields = form.querySelectorAll("[required]");
      let allValid = true;

      // Check each required input, select, or textarea for valid values
      requiredFields.forEach(function (field) {
        const value = field.value.trim();
        const isNumber = field.type === "number";
        const numVal = Number(value);

        let fieldOk = Boolean(value);
        if (field.type === "email" && fieldOk) {
          fieldOk = field.checkValidity();
        }
        if (isNumber && fieldOk) {
          const min = field.min !== "" ? Number(field.min) : -Infinity;
          const max = field.max !== "" ? Number(field.max) : Infinity;
          fieldOk = !isNaN(numVal) && numVal >= min && numVal <= max;
        }

        // Toggle aria-invalid so CSS / assistive tech reflects field validity
        if (!fieldOk) {
          allValid = false;
          field.setAttribute("aria-invalid", "true");
        } else {
          field.removeAttribute("aria-invalid");
        }
      });

      if (!allValid) {
        feedbackEl.textContent = "Please complete all required fields with valid information before submitting.";
        feedbackEl.style.color = "var(--crimson)";
        return;
      }

      // Show confirmation message and clear the form fields
      feedbackEl.textContent = "Thank you — your details are ready for Socialize review (client-side preview only; no backend connected).";
      feedbackEl.style.color = "hsla(152, 62%, 28%, 1)";
      form.reset();
    });
  });
});
