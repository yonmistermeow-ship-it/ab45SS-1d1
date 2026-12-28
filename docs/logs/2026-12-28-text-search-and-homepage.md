# Text, search and homepage fixes, 28 December 2026

Covers items C-4 to C-8, U-6, S-1, S-2, P-2, M-3 and M-4 in [IMPROVEMENTS.md](../IMPROVEMENTS.md). Not yet committed or published.

## What was done

- **Text:** corrected the listed typos and others found in a spelling check of all pages: "Malina", "Preperation", "Enviroment", "Mainteinance", "adpotion", "used cases", and "AlBotics" written with a small L. Fixed two browser titles and the copyright year, and added the Indonesia button.
- **Menu:** renamed the menu link to "2025 Events". The footer's "AIBotics 2025" still opens `aibotics-2025.html`.
- **Search and link previews:** 27 pages now have their own description, page address and preview image. Eleven event pages use their event cover. IRE 2025, Robot World 2025 and all other pages use a general AIBotics card.
- **Homepage:** starting a new background animation now stops the one before it.
- **Descriptions:** the seven slideshow photos and 13 event cards now have real descriptions.
- **Cleanup:** deleted `samplepage.html`. No page linked to it. The publishing workflow removes `docs` from its own copy before uploading.

## Checks

- Every local link, photo, preview image and sitemap entry points to a file that exists.
- Clicked all 17 filter buttons in Chrome. Each showed only that country's members.
- After clicking all 17, the old script redrew the panel background about 18 times per frame. The new one redraws it once.

## Not checked

- The publishing workflow only runs on GitHub, so the `docs` step is untested until the next publish.
- Link previews on LinkedIn and WhatsApp can only be seen once the site is published.

## Good to know

- On the 2025 partner events page, the IRE and Robot World descriptions name the event, not the picture, because both covers still need replacing (C-2).
- If the IRE page is held back when publishing, also remove it from `sitemap.xml` and from the description in `aib-partner-2025.html`.
- New items were added: C-12 and C-13.

## Follow-up: BCT Expo 2025 and ATxSG 2024

- **BCT Expo 2025:** the new text uses the [venue's event listing](https://www.impact.co.th/en/visitors/event-calendar/exhibition-trade/building-construction-technology-expo-2025-bct-expo-2025), the [organiser's press release](https://www.aap.com.au/aapreleases/cision20250826ae59191), and the session title in the gallery photos. Exhibitor and visitor numbers were left out, because only forecasts were found: 150 exhibitors and 4,000 visitors.
- **ATxSG 2024:** the session graphic in the gallery says it was part of ATxEnterprise. The [organiser's announcement](https://asiatechxsg.com/event-announcements/press-release-1-2024/) puts ATxEnterprise at Singapore EXPO, so the cover image looks wrong, not the page.
