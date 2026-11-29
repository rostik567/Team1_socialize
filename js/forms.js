document.addEventListener("DOMContentLoaded", function () {
  const forms = document.querySelectorAll("form.styled-form");

  forms.forEach(function (form) {
    let feedbackEl = form.querySelector(".form-feedback");
    if (!feedbackEl) {
      feedbackEl = document.createElement("div");
      feedbackEl.className = "form-feedback";
      feedbackEl.setAttribute("role", "status");
      feedbackEl.setAttribute("aria-live", "polite");
      form.appendChild(feedbackEl);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const requiredFields = form.querySelectorAll("[required]");
      let allValid = true;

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

      feedbackEl.textContent = "Thank you — your details are ready for Socialize review (client-side preview only; no backend connected).";
      feedbackEl.style.color = "hsla(152, 62%, 28%, 1)";
      form.reset();
    });
  });
});
