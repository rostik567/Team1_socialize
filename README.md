# Socialize: Sponsorship Matchmaking for Kamloops Events

**Course:** COMP 2680 Website Design and Development (Section 02)
**Student:** Rostik Ghimire (T00721753), completed individually (Team 1 project)

## Project Description

> **Note on content:** This is a course project. The business scenario is based on Enactus TRU sponsorship work in Kamloops, but the prices, fee terms, KamCon 2026 results, sponsor counts and the booking deadline shown on the site are **sample figures created by the student** for this assignment. They are not confirmed data from any real organization.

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
- Vanilla JavaScript (countdown, last-updated footer date, form validation with pop-up alerts and error messages beside each field)
- No third-party frameworks or libraries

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
│   ├── main.js         (footer date, countdown, equal-height boxes)
│   └── forms.js        (form validation + alerts)
├── images/             (socialize-logo.svg, kamcon-banner.jpg, kamcon-poster.jpg, kamcon-crowd.jpg, kamcon-venue.jpg)
├── media/              (socialize-intro.mp4, kamcon-highlight.mp4)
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
- **Countdown date is fixed.** The countdown targets a hard-coded date in `js/main.js` (`SPONSORSHIP_DEADLINE`). After that date it shows "This sponsorship window has closed" until the date is changed.
- **Child safety.** Wide shots only, with no photographs of individual children.

## Future Enhancements

- A back end that receives organizer and sponsor forms.
- Replace the sample figures with confirmed data from Socialize and event organizers, with their written permission.
- A directory of upcoming events once Socialize has more than one delivered event.
- Post-event reports for sponsors.
