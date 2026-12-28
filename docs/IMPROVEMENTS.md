# Improvements

Known problems and ideas for the site. Most items came from the [28 December 2026 review](logs/2026-12-28-site-review.md).

**Status:** Open, In progress, Waiting (needs information or access), Done (add the date). Done items are deleted once they are published, and [CHANGELOG.md](CHANGELOG.md) keeps the record.

Questions for the site owner are in `NEEDED-FROM-DAD.md` (kept on the maintainer's computer, not on GitHub).

## High priority

| ID | Item | What to do | Status |
|---|---|---|---|
| D-1 | `aibotics.tech` has an extra DNS address, `66.96.163.134`, that serves a parked ad page. Some visitors who leave out `www` can land there. | Delete only that A record on `aibotics.tech` itself. Keep the four GitHub addresses, `185.199.108.153` to `185.199.111.153`. Also keep the MX, `mx` and `mail` records, and the old hosting account: the domain's email still runs there. | Waiting: DNS access |
| D-2 | `https://aibotics.tech` gives a certificate error, and `http://www.aibotics.tech` does not redirect to HTTPS. | After D-1, re-save the custom domain in the GitHub Pages settings and turn on **Enforce HTTPS**. | Waiting: D-1 |
| G-1 | All 43 gallery photos on the four 2025 partner event pages open a 2024 BCT photo when clicked. | Make each `data-img` match its own `src`. Pages: `bct` (8), `bta` (7), `ire` (16), `rw` (12). | Done 28 Dec 2026, not yet published |
| P-1 | The Robot World 2025 page loads 62 MB of images. Robot World 2024 loads 16 MB. | Resize the photos and add `loading="lazy"` to galleries. | Done 28 Dec 2026, not yet published |

## Content

| ID | Item | What to do | Status |
|---|---|---|---|
| C-1 | The homepage says "AIBotics 2023 will be a 2-day convention". | Replace with current text. | Waiting: new text |
| C-2 | On `aib-partner-2025.html`, the IRE card uses the BCT cover, and the Robot World card uses the 2024 cover with 2024 dates. | Put the new covers, `AIBotics2025_PE_Cover_IRE.jpg` and `AIBotics2025_PE_Cover_RW.jpg`, on the cards. | Waiting: covers are on the cards; IRE logo to confirm |
| C-3 | No 2026 or upcoming events are shown. | Add them once confirmed. | Waiting: event details |
| C-4 | "AIBotics 2025" opens `aib-partner-2025.html` from the menu but `aibotics-2025.html` from the footer. | Choose one page, or give the links different names. | Done 28 Dec 2026, not yet published |
| C-5 | Contact and Thank You pages have the browser title "AIBotics 2022 Go-Digital Series". | Give each its own title. | Done 28 Dec 2026, not yet published |
| C-6 | Spelling and spacing errors: "Isreal" (`index.html`); "Leaveraging", "Oppotunities", "Consturction" (`aibotics-2025.html`, `aib-partner-2025-bta.html`); "andsocial", "industryis" (`aibotics-2025.html`, `aib-partner-2025.html`); "accessmultiple", "AI &Robotic" (`aibotics-2025.html`). | Correct them. | Done 28 Dec 2026, not yet published |
| C-7 | Indonesia has an advisory panel member but no filter button. | Add the button to `index.html`. | Done 28 Dec 2026, not yet published |
| C-8 | The footer copyright year is 2025. | Update `footer.html`. | Done 28 Dec 2026, not yet published |
| C-9 | The BuildTech Asia 2025 page and card say 24 March 2025. The event's own poster says 18 to 20 March, and its slides date the forum 19 March. | Confirm the date, then correct both pages. | Waiting: confirmation |
| C-10 | The BuildTech Asia 2025 gallery includes a 2024 graphic and two near-identical group photos. The ATxSG 2024 gallery includes a June 2023 photo. | Decide whether to keep them. | Waiting: decision |
| C-11 | The Data Protection Notice ends with copyright and disclaimer text left over from the PDPC template. | Confirm it can be removed. | Waiting: confirmation |
| C-12 | The BCT 2025 page described BCT Expo 2024, and the AIBotics 2022 Day 2 programme was titled "Future of Web Development". | Replaced the BCT text. Day 2 is now "Future Tech, Work & Skills", after its three tracks. | Done 28 Dec 2026, not yet published |
| C-13 | The ATxSG 2024 cover image said Capella Singapore, but the session was at Singapore EXPO. | Corrected the cover and its copy in `assets/social/`. | Done 28 Dec 2026, not yet published |
| C-14 | Past events are described as upcoming. The three partner year pages say AIBotics "will be co-hosting" forums, and `aibotics-2023.html` still invites people to exhibit. | Rewrite in the past tense and remove the invitation to exhibit. | Done 28 Dec 2026, not yet published |
| C-15 | `aibotics-2025.html` and `aib-partner-2025-bta.html` show the same eight videos. | Consider one 2025 page that links to the four events. | Open |
| C-16 | It is not clear whether the AIBotics 2023 conference went ahead as planned on 15 and 16 November 2023. `aibotics-2023.html` has photos of the venue but none of the event. | Confirm. The page now describes the planned programme in neutral wording. | Waiting: confirmation |

## Visitor experience

| ID | Item | What to do | Status |
|---|---|---|---|
| U-1 | The homepage banner has no button or next step. | Added "See our 2025 events" and "Partner with us" buttons. When the next event is confirmed (C-3), point the first button to it. | Done 28 Dec 2026, not yet published |
| U-2 | The footer's "Join Us" links open Outlook on the web, which does not suit people who use other email. | Link to the contact form instead, with the topic already selected. | Done 28 Dec 2026, not yet published |
| U-3 | The contact form requires acceptance of "Terms and Conditions" but links to none. | Link the relevant notice, such as the Data Protection Notice, and match the wording to it. | Done 28 Dec 2026, not yet published |
| U-4 | Contact form fields have placeholder text but no labels, which makes them harder to use with a screen reader. | Add labels. | Done 28 Dec 2026, not yet published |
| U-5 | Gallery photos have generic descriptions such as "Gallery Image 1". | Describe each photo. | Done 28 Dec 2026, not yet published |
| U-6 | Homepage slideshow photos and event cards still have generic descriptions such as "Slide 1" and "Event 2". | Describe each one. | Done 28 Dec 2026, not yet published |
| U-7 | It is not confirmed that pressing Reply on a contact form email goes to the visitor. FormSubmit's guide uses a field named `email`, and the form uses `Email`. | Send a test enquiry and press Reply. Rename the field if needed. | Open |
| U-8 | On a 390-pixel-wide phone, the homepage becomes up to 601 pixels wide and can slide sideways. The "Who Should Attend" animation causes it. | Clip that section. Tested: the width returns to 390. | Done 28 Dec 2026, not yet published |
| U-9 | Single event pages have no links onward and do not show the venue. | Add the venue, links to the previous and next event, and a link back to the year page. | Done 28 Dec 2026, not yet published |
| U-10 | Nothing stops a video when a visitor switches to another video tab, so its sound can carry on. | Stop the old video on switching. | Done 28 Dec 2026, not yet published |
| U-11 | Enlarged gallery photos have no next, previous or close button. Gallery photos cannot be opened with a keyboard. | Build this into one shared gallery script (M-1). | Done 28 Dec 2026, not yet published |
| U-12 | The second heading on `about.html` is split in the wrong place: "International Recognition" and "Program a holistic view of how humans can benefit". | Make the label "International Recognition Program" and start the heading at "A holistic view". | Done 28 Dec 2026, not yet published |
| U-13 | On the contact page, Submit is a faint outline button, the email address is not a link, there are two titles, and there are no autofill hints. | Use a solid button, link the address, keep one title and add the hints. | Done 28 Dec 2026, not yet published |
| U-14 | The menu does not show which page is open, 2025 is outside "Partner Events", the phone menu button has no name for screen readers, and footer links are only 19 pixels tall. | Fix in `navbar.html`, `footer.html` and the styles. | Done 28 Dec 2026, not yet published |
| U-15 | On a phone, the homepage is about 14 screens long, partly because the 20 advisory panel members are in one column. | Show two per row. | Done 28 Dec 2026, not yet published |
| U-16 | The homepage slideshow changes every 2.9 seconds with no controls, and animations ignore the "reduce motion" setting. | Add controls, slow it down and respect the setting. | Done 28 Dec 2026, not yet published |
| U-17 | A thin line shows under the menu at some zoom levels, such as 125%. The blue "Learn More" buttons on the Go-Digital pages are off-brand and slightly too pale to read easily. | Overlap the sections by a pixel, and use brand colours. | Done 28 Dec 2026, not yet published |
| U-18 | The homepage does not say what AIBotics is until after the long Chair's message. | Move "Why AIBotics?" above it and shorten the message with a "Read more" link. | Open |
| U-19 | Smaller accessibility points: some calendar icons have no description, all 76 videos are named "YouTube video player", heading levels skip, and pages do not mark their main content. | Add descriptions and video titles, and tidy the headings. | Open |

## Search, speed and upkeep

| ID | Item | What to do | Status |
|---|---|---|---|
| S-1 | No page has a search description or social preview tags. | Add both to every page. | Done 28 Dec 2026, not yet published |
| S-2 | There is no `sitemap.xml` or `robots.txt`. | Add both. | Done 28 Dec 2026, not yet published |
| P-2 | Each click on a homepage country filter starts another background animation without stopping the last. | Stop the old animation first, in `script/script.js`. | Done 28 Dec 2026, not yet published |
| P-3 | Event covers are far larger than shown. The 2023 partner page loads 8 MB, the 2024 page 3.9 MB, and the homepage 5.3 MB, mostly slideshow photos. | Resize the covers and slideshow photos. | Done 28 Dec 2026, not yet published |
| M-1 | Each event page has its own copy of the gallery script, and photo paths are typed twice. This is how G-1 spread. | Use one shared script that opens the thumbnail's own `src`. | Done 28 Dec 2026, not yet published |
| M-2 | Event pages are made by copying an older page. | Consider a simple site generator, such as Eleventy, with one event template. | Open |
| M-3 | `samplepage.html` is a leftover template that is published with the site. | Remove it. | Done 28 Dec 2026, not yet published |
| M-4 | This `docs` folder will be published with the website. | Exclude it in `.github/workflows/static.yml` if that is not wanted. | Done 28 Dec 2026, not yet published |
