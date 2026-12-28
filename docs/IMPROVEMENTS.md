# Improvements

Known problems and ideas for the site. Most items came from the [28 December 2026 review](logs/2026-12-28-site-review.md).

**Status:** Open, In progress, Waiting (needs information or access), Done (add the date). Done items are deleted once they are published, and [CHANGELOG.md](CHANGELOG.md) keeps the record.

Questions for the site owner are in `NEEDED-FROM-DAD.md` (kept on the maintainer's computer, not on GitHub).

## High priority

| ID | Item | What to do | Status |
|---|---|---|---|
| D-1 | `aibotics.tech` has an extra DNS address, `66.96.163.134`, that serves a parked ad page. Some visitors who leave out `www` can land there. | Delete only that A record on `aibotics.tech` itself. Keep the four GitHub addresses, `185.199.108.153` to `185.199.111.153`. Also keep the MX, `mx` and `mail` records, and the old hosting account: the domain's email still runs there. | Waiting: DNS access |
| D-2 | `https://aibotics.tech` gives a certificate error, and `http://www.aibotics.tech` does not redirect to HTTPS. | After D-1, re-save the custom domain in the GitHub Pages settings and turn on **Enforce HTTPS**. | Waiting: D-1 |

## Content

| ID | Item | What to do | Status |
|---|---|---|---|
| C-1 | The homepage says "AIBotics 2023 will be a 2-day convention". | Replace with current text. | Waiting: new text |
| C-2 | The IRE logo on the IRE 2025 cover comes from the corner of a conference photo, and the banquet stage shows different logos. | Confirm the logo. If it is wrong, replace it on `AIBotics2025_PE_Cover_IRE.jpg` and `assets/social/2025-ire.jpg`. | Waiting: confirmation |
| C-3 | No 2026 or upcoming events are shown. | Add them once confirmed. | Waiting: event details |
| C-9 | The BuildTech Asia 2025 page and card say 24 March 2025. The event's own poster says 18 to 20 March, and its slides date the forum 19 March. | Confirm the date, then correct both pages and add the event details for Google. | Waiting: confirmation |
| C-10 | The BuildTech Asia 2025 gallery includes a 2024 graphic and two near-identical group photos. The ATxSG 2024 gallery includes a June 2023 photo. | Decide whether to keep them. | Waiting: decision |
| C-11 | The Data Protection Notice ends with copyright and disclaimer text left over from the PDPC template. | Confirm it can be removed. | Waiting: confirmation |
| C-15 | `aibotics-2025.html` and `aib-partner-2025-bta.html` show the same eight videos. | Consider one 2025 page that links to the four events. | Open |
| C-16 | It is not clear whether the AIBotics 2023 conference went ahead as planned on 15 and 16 November 2023. `aibotics-2023.html` has photos of the venue but none of the event. | Confirm. The page now describes the planned programme in neutral wording. | Waiting: confirmation |

## Visitor experience

| ID | Item | What to do | Status |
|---|---|---|---|
| U-7 | It is not confirmed that pressing Reply on a contact form email goes to the visitor. FormSubmit's guide uses a field named `email`, and the form uses `Email`. | Send a test enquiry and press Reply. Rename the field if needed. | Open |
| U-18 | The homepage does not say what AIBotics is until after the long Chair's message. | Move "Why AIBotics?" above it and shorten the message with a "Read more" link. | Open |
| U-19 | Smaller accessibility points: some calendar icons have no description, all 76 videos are named "YouTube video player", heading levels skip, and pages do not mark their main content. | Add descriptions and video titles, and tidy the headings. | Open |

## Search, speed and upkeep

| ID | Item | What to do | Status |
|---|---|---|---|
| M-2 | Event pages are made by copying an older page. | Consider a simple site generator, such as Eleventy, with one event template. | Open |
