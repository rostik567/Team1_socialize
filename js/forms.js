/* ==========================================================================
   Socialize - Form Validation (js/forms.js)
   Used on organizers.html, sponsors.html and contact.html.

   How it works:
     - Each <form class="styled-form"> has the "novalidate" attribute, so the
       browser's own pop-ups are switched off and THIS script decides.
     - It reads the HTML5 rules written on the fields (required, type,
       pattern, min, max) through field.validity.
     - On submit, if something is wrong:
         1. a pop-up alert() lists the problems, and
         2. an error message appears right beside the exact field with the problem.
     - If everything is fine, a pop-up alert() confirms and the form resets.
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
    // A field can supply a shorter name for its messages with data-name="..."
    if (field.dataset.name) {
      return field.dataset.name;
    }
    const label = form.querySelector('label[for="' + field.id + '"]');
    if (!label) {
      return field.name || "This field";
    }
    // Take only the label's own text (not a live <output> such as "$500")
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

  /* ---------- Error messages beside the fields ---------- */
  // Finds (or creates) the small message box that sits right after a field.
  // "anchor" is the element the box goes after; "key" makes its id unique.
  function getErrorBox(anchor, key) {
    let box = document.getElementById(key + "-error");
    if (!box) {
      box = document.createElement("span");
      box.id = key + "-error";
      box.className = "field-error";
      box.setAttribute("aria-live", "polite");
      anchor.insertAdjacentElement("afterend", box);
    }
    return box;
  }

  function showError(anchor, key, message) {
    getErrorBox(anchor, key).textContent = message;
    if (anchor.matches("input, select, textarea")) {
      anchor.setAttribute("aria-invalid", "true");
      anchor.setAttribute("aria-describedby", key + "-error");
    }
  }

  function clearError(anchor, key) {
    const box = document.getElementById(key + "-error");
    if (box) {
      box.textContent = "";
    }
    if (anchor.matches("input, select, textarea")) {
      anchor.removeAttribute("aria-invalid");
      anchor.removeAttribute("aria-describedby");
    }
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

    // Remove a field's error message as soon as the person edits that field
    form.addEventListener("input", function (event) {
      const field = event.target;
      if (field.name === "audience") {
        const group = field.closest("fieldset");
        clearError(group, "audience");
      } else if (field.id) {
        clearError(field, field.id);
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();                       // stop the page reloading

      const errors = [];                            // messages for the pop-up
      let firstBadField = null;

      // ----- Check every normal field; show its message right beside it -----
      form.querySelectorAll("input, select, textarea").forEach(function (field) {
        if (field.name === "audience") {
          return;                                   // checkboxes are checked as a group below
        }

        const message = errorFor(form, field);

        if (message) {
          errors.push(message);
          showError(field, field.id, message);
          if (!firstBadField) {
            firstBadField = field;
          }
        } else {
          clearError(field, field.id);
        }
      });

      // ----- Checkbox group: at least one box must be ticked -----
      const audienceBoxes = form.querySelectorAll('input[name="audience"]');
      if (audienceBoxes.length > 0) {
        const group = audienceBoxes[0].closest("fieldset");

        if (!form.querySelector('input[name="audience"]:checked')) {
          const message = "Choose at least one audience you want to reach.";
          errors.push(message);
          showError(group, "audience", message);
          if (!firstBadField) {
            firstBadField = audienceBoxes[0];
          }
        } else {
          clearError(group, "audience");
        }
      }

      // ----- Something is wrong: pop-up alert, then focus the first bad field -----
      if (errors.length > 0) {
        alert("Please fix the following before submitting:\n\n" + errors.join("\n"));
        if (firstBadField) {
          firstBadField.focus();
        }
        return;
      }

      // ----- Everything is valid -----
      // This site has no back end, so nothing is stored or sent (see README).
      alert(
        "Thanks! Your details look complete. This site does not store or send " +
        "form entries yet, so please also email socialize.ca@gmail.com to start the conversation."
      );
      form.reset();
    });
  });
});
