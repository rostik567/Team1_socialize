/* ==========================================================================
   Socialize - Form Validation (js/forms.js)
   Used on organizers.html, sponsors.html and contact.html.

   How it works:
     - Each <form class="styled-form"> has the "novalidate" attribute, so the
       browser's own pop-ups are switched off and THIS script decides.
     - It reads the HTML5 rules written on the fields (required, type,
       pattern, min, max) through field.validity.
     - On submit it shows an alert() AND a message under the form.
   ========================================================================== */

   document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Helper: today's date as "YYYY-MM-DD" (local time) ---------- */
    function todayString() {
      const now = new Date();
      const month = String(now.getMonth() + 1).padStart(2, "0");
      const day = String(now.getDate()).padStart(2, "0");
      return now.getFullYear() + "-" + month + "-" + day;
    }
  
    /* ---------- Helper: the readable name of a field (from its label) ---------- */
    function fieldLabel(form, field) {
      const label = form.querySelector('label[for="' + field.id + '"]');
      if (!label) {
        return field.name || "This field";
      }
      // Remove the "*" and any live <output> text such as "$500"
      return label.childNodes[0].textContent.replace("*", "").replace(":", "").trim();
    }
  
    /* ---------- Helper: turn a field's validity into a plain message ---------- */
    function errorFor(form, field) {
      const name = fieldLabel(form, field);
      const state = field.validity;
  
      // Spaces only counts as empty
      if (field.required && field.value.trim() === "") {
        return name + " is required.";
      }
      if (state.typeMismatch) {
        return "Enter a valid " + field.type + " for " + name + ".";
      }
      if (state.patternMismatch) {
        return field.title || name + " is not in the expected format.";
      }
      if (state.rangeUnderflow && field.type === "date") {
        return name + " cannot be in the past.";
      }
      if (state.rangeUnderflow || state.rangeOverflow) {
        return name + " must be between " + field.min + " and " + field.max + ".";
      }
      return "";   // no problem
    }
  
    /* ---------- Date inputs marked data-no-past cannot pick an earlier date ---------- */
    document.querySelectorAll('input[type="date"][data-no-past]').forEach(function (dateField) {
      dateField.min = todayString();
    });
  
    /* ---------- Range sliders show their value live in an <output> ---------- */
    document.querySelectorAll('input[type="range"][data-output]').forEach(function (slider) {
      const output = document.getElementById(slider.dataset.output);
  
      function showValue() {
        output.textContent = "$" + Number(slider.value).toLocaleString("en-CA");
      }
  
      slider.addEventListener("input", showValue);
      slider.form.addEventListener("reset", function () {
        setTimeout(showValue, 0);          // wait until the form has reset
      });
      showValue();
    });
  
    /* ---------- Attach validation to every form ---------- */
    document.querySelectorAll("form.styled-form").forEach(function (form) {
  
      // Paragraph under the form for success / error messages
      const feedback = document.createElement("p");
      feedback.className = "form-feedback";
      feedback.setAttribute("aria-live", "polite");
      form.appendChild(feedback);
  
      // Clear the red flag as soon as the person edits that field
      form.addEventListener("input", function (event) {
        event.target.removeAttribute("aria-invalid");
      });
  
      form.addEventListener("submit", function (event) {
        event.preventDefault();                       // stop the page reloading
  
        const errors = [];
        let firstBadField = null;
  
        form.querySelectorAll("input, select, textarea").forEach(function (field) {
          field.removeAttribute("aria-invalid");
          const message = errorFor(form, field);
  
          if (message) {
            errors.push(message);
            field.setAttribute("aria-invalid", "true");
            if (!firstBadField) {
              firstBadField = field;
            }
          }
        });
  
        // Checkbox group: at least one box must be ticked
        const audienceBoxes = form.querySelectorAll('input[name="audience"]');
        if (audienceBoxes.length > 0 && !form.querySelector('input[name="audience"]:checked')) {
          errors.push("Choose at least one audience you want to reach.");
          if (!firstBadField) {
            firstBadField = audienceBoxes[0];
          }
        }
  
        // ----- Something is wrong: alert + inline message, then focus the first bad field -----
        if (errors.length > 0) {
          feedback.className = "form-feedback is-error";
          feedback.textContent = errors.join(" ");
          alert("Please fix the following before submitting:\n\n" + errors.join("\n"));
          if (firstBadField) {
            firstBadField.focus();
          }
          return;
        }
  
        // ----- Everything is valid -----
        // This site has no back end, so nothing is stored or sent (see README).
        const success =
          "Thanks! Your details look complete. This site does not store or send " +
          "form entries yet, so please also email socialize.ca@gmail.com to start the conversation.";
        feedback.className = "form-feedback is-success";
        feedback.textContent = success;
        alert(success);
        form.reset();
      });
    });
  });