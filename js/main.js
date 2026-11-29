document.addEventListener("DOMContentLoaded", function () {
  const lastUpdatedEl = document.getElementById("last-updated");
  if (lastUpdatedEl) {
    const modifiedDate = document.lastModified ? new Date(document.lastModified) : new Date();
    const validDate = isNaN(modifiedDate.getTime()) ? new Date() : modifiedDate;
    lastUpdatedEl.textContent = validDate.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  const countdownBox = document.getElementById("countdown-box");
  if (countdownBox) {
    const deadline = new Date("2026-12-15T23:59:59").getTime();

    function updateCountdown() {
      const now = new Date().getTime();
      const diff = deadline - now;

      if (diff <= 0) {
        countdownBox.textContent = "Current sponsorship intake window closed";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      countdownBox.textContent =
        `${days}d : ${String(hours).padStart(2, "0")}h : ${String(minutes).padStart(2, "0")}m : ${String(seconds).padStart(2, "0")}s`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
});
