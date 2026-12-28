# Changelog

Changes to the site, newest first. IDs such as G-1 are the item numbers used in [IMPROVEMENTS.md](IMPROVEMENTS.md), where finished items are deleted. The [logs](logs/) explain them.

Entries up to April 2026 were reconstructed from the Git history on 28 December 2026.

## Unreleased

Nothing yet.

## 28 December 2026, third update

### Added
- Event details for Google (name, date, venue and picture) on 11 partner event pages. BuildTech Asia 2025 is left out until its date is confirmed, and JST Science Agora 2023 because Google does not support online-only events.
- Home-screen icons for iPhone and Android in `assets/icons/`, with `site.webmanifest`, on every page.

## 28 December 2026, second update

### Added
- `404.html`, the page visitors see when an address does not exist. It has the site menu and links to the main pages, and replaces GitHub's own page.
- `googlee7166ff0dcb6ce21.html`, which verifies the site with Google Search Console. It must stay in place.

## 28 December 2026

Main commit: `10f15e3`.

### Added
- Page for the Global Intelligent Robot Development Conference (IRE) 2025: `aib-partner-2025-ire.html`.
- New covers for IRE 2025 and Robot World 2025, with AI-generated pictures, and the official Robot World 2025 logo from the organiser's brochure. They are on the 2025 events page and in the link previews of both event pages (C-2).
- `.gitignore`, which keeps private notes, working files and passwords off GitHub.
- IRE 2025 card on `aib-partner-2025.html`.
- Homepage buttons: "See our 2025 events" and "Partner with us" (U-1).
- "APARA Membership" topic on the contact form (U-2).
- Subject line "AIBotics website enquiry" on contact form emails.
- This documentation folder, including a list of what is needed from the site owner.
- Venue, and links to the previous event, next event and year page, on all 13 partner event pages (U-9).
- Next, previous and close buttons in the enlarged photo view. Galleries also work with a keyboard (U-11).
- Previous, next and photo buttons on the homepage slideshow (U-16).
- `script/site.js`, one shared script for the menu, videos and galleries. It replaces 11 copies of the gallery script (M-1).
- "AIB @ Partner 2025" in the Partner Events menu, and a highlight on the open page (U-14).
- Search description and link preview tags on every page except Thank You, with preview images in `assets/social/` (S-1).
- `sitemap.xml` and `robots.txt` (S-2).
- Indonesia filter button on the advisory panel (C-7).

### Fixed
- Clicking a gallery photo on the four 2025 partner event pages now opens that photo, not a 2024 BCT photo (G-1).
- The homepage animation no longer slows down with each click on a country filter (P-2).
- Spelling and spacing errors on 11 pages, including "Isreal", "Malina" and "AlBotics" (C-6).
- The homepage no longer slides sideways on phones (U-8).
- A video now stops when the visitor switches to another video tab (U-10).
- The split heading on the About page (U-12).
- The thin line under the menu at some zoom levels (U-17).
- Browser titles of the Contact and Thank You pages (C-5).
- The BCT Expo 2025 page now describes the 2025 event, not BCT Expo 2024 (C-12).
- The AIBotics 2022 Day 2 programme title is now "Future Tech, Work & Skills" (C-12).
- The ATxSG 2024 cover now says Singapore EXPO, not Capella Singapore (C-13).

### Removed
- `samplepage.html`, a leftover template (M-3).
- The invitation to exhibit at AIBotics 2023 (C-14).

### Changed
- The menu link "AIBotics 2025" is now "2025 Events". The footer link keeps its name, as it opens a different page (C-4).
- The footer copyright year is now 2026 (C-8).
- Past events are described in the past tense on the three partner year pages, the AIBotics 2023 page and the AIBotics 2025 page (C-14).
- Contact page: solid Submit button, email link, one title and autofill hints (U-13).
- Footer links are taller, so they are easier to tap. The email address is now a link (U-14).
- The advisory panel shows two people per row on phones (U-15).
- The homepage slideshow changes every 6 seconds, not 2.9. Animations stop for visitors who ask their device for less movement (U-16).
- Blue outline buttons are now in the brand colour (U-17).
- Shrunk 11 event covers and five slideshow photos, from 15.4 MB to 2.5 MB. The 2023 covers changed from `.png` to `.jpg` (P-3).
- Homepage slideshow photos and event cards now have real descriptions (U-6).
- Search engines are asked not to list the Thank You page.
- Publishing now leaves the `docs` folder out of the website (M-4).
- The footer's "Join Us" links now open the contact form with the topic selected, instead of Outlook on the web (U-2).
- The contact form checkbox now asks for consent to use the visitor's details and links to the Data Protection Notice, instead of unnamed terms and conditions (U-3).
- All 116 gallery photos now have a written description for screen readers and search engines, and the enlarged view uses it too (U-5).
- Contact form fields now have visible labels, and optional fields are marked (U-4).
- Shrunk 16 oversized Robot World photos to at most 1600 pixels on the longest side. Robot World 2025 images went from 62.4 MB to 2.9 MB, and Robot World 2024 from 16.4 MB to 3.3 MB (P-1).
- Photos in all 11 galleries now load only as visitors scroll towards them (P-1).
- Image description on the BuildTech Asia card in `aib-partner-2025.html`.

## 7 April 2026

### Added
- Robot World 2025 page, `aib-partner-2025-rw.html` (`bc4b293`).
- Photos for BCT, BuildTech Asia, IRE and Robot World 2025 (`bc4b293`).

### Changed
- BCT 2025, BuildTech Asia 2025 and 2025 partner events pages (`bc4b293`).
- Text fixes on the Robot World 2025 and 2025 partner events pages (`8c27f6d`).
- The BCT and BuildTech Asia 2025 covers were renamed from `.PNG` to `.jpg` (`5e1dadb`).

## 14 October 2025

### Added
- 2025 partner events page, with pages for BCT and BuildTech Asia (`dda8684`).
- Cover images for BCT and BuildTech Asia 2025 (`43b893a`).

### Changed
- AIBotics 2025 page and the navigation menu (`dda8684`).

## 9 September 2025

### Added
- First version of the site in this repository (`f3e5607`).
- Automatic publishing to GitHub Pages (`57ddfae`).
