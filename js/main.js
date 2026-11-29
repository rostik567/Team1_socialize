/* ==========================================================================
   Socialize - Core Site Scripts (js/main.js)
   Handles shared footer metadata and the homepage sponsorship countdown timer.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  // Populate "Last updated" in the footer using the document's modified date
  const lastUpdatedEl = document.getElementById("last-updated");
  if (lastUpdatedEl) {
    const modifiedDate = document.lastModified ? new Date(document.lastModified) : new Date();
    // Fallback to current date if document.lastModified is unavailable or invalid
    const validDate = isNaN(modifiedDate.getTime()) ? new Date() : modifiedDate;
    lastUpdatedEl.textContent = validDate.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  // Live countdown timer for the next sponsorship intake deadline (homepage only)
  const countdownBox = document.getElementById("countdown-box");
  if (countdownBox) {
    const deadline = new Date("2026-12-15T23:59:59").getTime();

    function updateCountdown() {
      const now = new Date().getTime();
      const diff = deadline - now;

      // Stop counting and show a closed message once the deadline passes
      if (diff <= 0) {
        countdownBox.textContent = "Current sponsorship intake window closed";
        return;
      }

      // Convert remaining milliseconds into days, hours, minutes, and seconds
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      // Pad hours, minutes, and seconds to two digits for a consistent display
      countdownBox.textContent =
        `${days}d : ${String(hours).padStart(2, "0")}h : ${String(minutes).padStart(2, "0")}m : ${String(seconds).padStart(2, "0")}s`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
});
