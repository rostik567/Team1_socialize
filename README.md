# Socialize — Sponsorship Matchmaking for Kamloops Events (Enactus TRU)

## Project Description
Socialize is a five-page front-end web application built for an Enactus Thompson Rivers University (TRU) social enterprise initiative in Kamloops, British Columbia. It connects local event organizers with Kamloops businesses seeking event sponsorships, featuring a live intake countdown, organizer and sponsor intake workflows, sponsorship tier and service tables, client-side form validation, and a case study on KamCon 2026 at the TRU Campus Activity Centre.

## Tech Stack
- Semantic HTML5 (`index.html`, `organizers.html`, `sponsors.html`, `work.html`, `contact.html`)
- External CSS3 (`css/styles.css`, `css/layouts.css`) using CSS Grid, CSS Float with clearfix, combinators, RGBA/HSLA colors, pseudo-classes, shadows, opacity, transitions, animations, and responsive media queries
- Vanilla JavaScript (`js/main.js`, `js/forms.js`) for the countdown timer, dynamic last-updated footer date, inline/live-region form validation, and validation alerts

## How to Run Locally
1. Clone or download the repository and open the `Team1_Socialize` project folder.
2. Open `index.html` directly in any modern web browser (Chrome, Safari, Firefox, or Edge), or serve the folder locally from Terminal using Python:
   `python3 -m http.server 8000`
   and visit `http://localhost:8000` in your browser.
3. Navigate across all five pages using the top navigation bar and test the footer links and forms on `organizers.html`, `sponsors.html`, and `contact.html`.

## Known Limitations & Future Enhancements
- **Client-side prototype:** Form submissions validate inputs in the browser and display feedback/alerts rather than persisting records to a live backend database or sending automated emails.
- **Media assets:** Ensure final local image files (`images/kamcon-banner.jpg`, `images/kamcon-poster.jpg`) and the short overview video (`media/socialize-intro.mp4`) are placed in their folders before final submission.
- **Future enhancements:** Add a server-side or form-handler backend for organizer/sponsor leads, expandable event directories, and post-event sponsor reporting dashboards.
