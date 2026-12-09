# Socialize: Sponsorship Matchmaking for Kamloops Events

**Course:** COMP 2680 Website Design and Development (Section 02)
**Student:** Rostik Ghimire - T00721753, Muhammad Adeel — T00753316, Roemar Bryan — T00753074, Parteek Gill — T00737400, Ryan Marindire - T00768094

## Project Description

> **Note on content:** This is a course project. The business scenario is based on Enactus TRU sponsorship work in Kamloops, but the prices, fee terms, KamCon 2026 results, sponsor counts and the booking deadline shown on the site are **sample figures created by the student** for this assignment. They are not confirmed data from any real organization. To keep this honest, the sample figures are labelled where they appear (the home page countdown and "no cost" line, the organizers page fee box, the sponsor price table, the FAQ fee answer and the results table), and every page has a footer line saying so. The photos and videos are from the event itself.

Socialize is a sponsorship sales project run through Enactus TRU in Kamloops. It connects event organizers who need sponsors with local businesses that want to be seen by a local audience. This website gives Socialize a public front door with two paths: one for event organizers and one for sponsors.

The site has five pages:

| Page | File | Layout technique |
|------|------|------------------|
| Home | `index.html` | CSS Grid |
| For organizers | `organizers.html` | CSS Float |
| For sponsors | `sponsors.html` | CSS Grid |
| Our work (KamCon 2026) | `work.html` | CSS Grid |
| Contact, FAQ and privacy | `contact.html` | CSS Grid |

Each page uses only one layout technique. Flexbox is not used.

## Built With

- HTML5 (semantic tags, forms, table, video)
- CSS3 (Grid, Float, RGBA/HSLA colours, transitions, animation, media queries; mobile-first)
- Vanilla JavaScript (countdown, live date and time, last-updated footer date, form validation with pop-up alerts and error messages beside each field)
- No third-party frameworks or libraries

## Accessibility

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) and a logical heading order on every page.
- Every form control has a connected `<label>`. Required fields are marked and explained. Each error message is linked to its field with `aria-describedby` and starts with the word "Error:", so it is not shown by colour alone.
- Real `<a>` links and `<button>` elements are used, so everything works with the Tab key. Keyboard focus is shown with a clear outline.
- Meaningful `alt` text on images (including text inside images), empty `alt` on decorative images, and `aria-label` on the logo link and videos.
- Decorative arrows are hidden from screen readers with `aria-hidden`; the current page is marked with `aria-current`.
- Text and form-border colours were chosen for strong contrast, and animations are switched off for people who prefer reduced motion.
- A "Go to the form" button at the top of the organizers, sponsors and contact pages jumps straight to the form.

## Project Structure

```
Team1_Socialize/
├── index.html
├── organizers.html
├── sponsors.html
├── work.html
├── contact.html
├── css/
│   ├── styles.css      (shared look: palette, header, nav, hero, footer)
│   └── layouts.css     (Grid, Float, components, forms, tables, animations)
├── js/
│   ├── main.js         (footer date, countdown, live clock, equal-height boxes)
│   └── forms.js        (form validation + alerts)
├── images/
│   ├── socialize-logo.svg
│   ├── hero-campus.jpg        (wide campus photo behind the home page hero)
│   ├── intro-poster.jpg       (landscape poster taken from the intro video)
│   ├── highlight-poster.jpg   (landscape poster made from the highlight video)
│   ├── kamcon-banner.jpg      (KamCon Roll Initiative logo)
│   ├── kamcon-crowd.jpg       (vendor table photo, resized to 1600 px wide)
│   └── kamcon-venue.jpg       (KamCon 2026 first-floor map)
├── media/
│   ├── socialize-intro.mp4    (59.6 seconds, 1280x720)
│   └── kamcon-highlight.mp4   (28 seconds, portrait phone video)
└── README.md
```

## How to Run the Website Locally

1. Download or clone the repository and open the `Team1_Socialize` folder.
2. Double-click `index.html` to open it in any modern browser (Chrome, Safari, Firefox or Edge).
3. Optional: to run it from a local server, open Terminal in the project folder and run:
   `python3 -m http.server 8000`
   then visit `http://localhost:8000` in your browser.
4. Use the top navigation to visit all five pages and try the forms on the organizers, sponsors and contact pages.

## Known Limitations

- **No database.** Form entries are checked in the browser but are not stored or emailed, because server-side development is outside this course.
- **No accounts, logins or sponsor dashboards.**
- **No automated matching.** Pairing an event with a sponsor stays a human job.
- **One event only.** Content is limited to the one event Socialize has delivered, KamCon 2026.
- **Sample data.** Sponsorship price ranges (Table 1), KamCon 2026 results (Table 2), the 10% fee capped at $1,500 per event, and the "book before Christmas" deadline (December 24, 2026, 23:59) are invented for this course project and are labelled as sample figures on the pages.
- **Countdown date is fixed.** The countdown targets a hard-coded date in `js/main.js` (`SPONSORSHIP_DEADLINE`). After that date it shows "This sponsorship window has closed" until the date is changed. The live date and time line on the home page keeps working either way.
- **Portrait highlight video.** `kamcon-highlight.mp4` was filmed on a phone in portrait (720x1280). It is shown centred in a 16:9 frame, so there are dark bars on each side.
- **Gallery images.** The gallery has a logo, a vendor table photo and a venue map. More photos of the event itself would strengthen it.

## Future Enhancements

- A back end that receives organizer and sponsor forms.
- Replace the sample figures with confirmed data from Socialize and event organizers, with their written permission.
- A directory of upcoming events once Socialize has more than one delivered event.
- Post-event reports for sponsors.
- A short landscape version of the KamCon highlight video.
