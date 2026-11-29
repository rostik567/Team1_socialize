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
});
