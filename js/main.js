/* ==========================================================================
   Socialize - Shared Scripts (js/main.js)
   Loaded on every page. Does four jobs:
     1. Writes the "Last updated" date into the footer (JavaScript DOM)
     2. Runs the sponsorship-deadline countdown on the home page
     3. Shows a live system date and time on the home page
     4. Makes the two float boxes on the organizers page the same height
   ========================================================================== */

/* Sample booking deadline for this course project: sponsorships must be booked
   before Christmas, so the window closes at the end of December 24, 2026.
   Format: "YYYY-MM-DDTHH:MM:SS" in local time. */
const SPONSORSHIP_DEADLINE = "2026-12-24T23:59:59";

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Footer: last updated date ---------- */
  // document.lastModified is the date this page file was last saved.
  // If the browser cannot supply it, we fall back to today's date.
  const lastUpdatedEl = document.getElementById("last-updated");

  if (lastUpdatedEl) {
    let updated = new Date(document.lastModified);

    if (isNaN(updated.getTime())) {
      updated = new Date();
    }

    lastUpdatedEl.textContent = updated.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  /* ---------- 2. Home page: countdown to the sponsorship deadline ---------- */
  // Only the home page has #countdown-box, so other pages skip this part.
  const countdownBox = document.getElementById("countdown-box");

  if (countdownBox) {
    const deadline = new Date(SPONSORSHIP_DEADLINE).getTime();
    let timerId = null;

    function updateCountdown() {
      const remaining = deadline - new Date().getTime();   // milliseconds left

      // Deadline passed: show a message and stop the timer
      if (remaining <= 0) {
        countdownBox.textContent = "This sponsorship window has closed";
        clearInterval(timerId);
        return;
      }

      const days = Math.floor(remaining / (1000 * 60 * 60 * 24));
      const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((remaining / (1000 * 60)) % 60);
      const seconds = Math.floor((remaining / 1000) % 60);

      // padStart adds a leading zero so 5 becomes "05"
      countdownBox.textContent =
        days + "d : " +
        String(hours).padStart(2, "0") + "h : " +
        String(minutes).padStart(2, "0") + "m : " +
        String(seconds).padStart(2, "0") + "s";
    }

    updateCountdown();                                  // show the time immediately
    timerId = setInterval(updateCountdown, 1000);       // then refresh every second
  }

  /* ---------- 3. Home page: live system date and time ---------- */
  // Reads the visitor's computer clock, so it keeps working after the countdown ends.
  const clockEl = document.getElementById("live-clock");

  if (clockEl) {
    function updateClock() {
      const now = new Date();
      const datePart = now.toLocaleDateString("en-CA", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      const timePart = now.toLocaleTimeString("en-CA");

      clockEl.textContent = datePart + ", " + timePart;
      clockEl.setAttribute("datetime", now.toISOString());
    }

    updateClock();                          // show the time immediately
    setInterval(updateClock, 1000);         // then refresh every second
  }

  /* ---------- 4. Organizers page: equal-height boxes ---------- */
  // Float columns cannot match each other's height with CSS alone, so we
  // measure both boxes and give them the height of the taller one.
  // Only the organizers page has these two boxes, so other pages skip this part.
  const leftBox = document.querySelector(".float-col-left");
  const rightBox = document.querySelector(".float-col-right");

  function matchBoxHeights() {
    // Reset first so the boxes can shrink again when the window is resized
    leftBox.style.minHeight = "";
    rightBox.style.minHeight = "";

    // Boxes only sit side by side at 769px and wider (see layouts.css)
    if (window.matchMedia("(min-width: 769px)").matches) {
      const tallest = Math.max(leftBox.offsetHeight, rightBox.offsetHeight);
      leftBox.style.minHeight = tallest + "px";
      rightBox.style.minHeight = tallest + "px";
    }
  }

  if (leftBox && rightBox) {
    matchBoxHeights();
    window.addEventListener("load", matchBoxHeights);     // again once fonts are ready
    window.addEventListener("resize", matchBoxHeights);   // and when the window changes size
  }
});
