# AIBotics website documentation

Records for the AIBotics Asia website, <https://www.aibotics.tech>.

| File | What it holds | When to update it |
|---|---|---|
| [CHANGELOG.md](CHANGELOG.md) | What changed on the site, newest first | With every change to the site |
| [IMPROVEMENTS.md](IMPROVEMENTS.md) | Only what still needs fixing | When something is found, started, finished or published |
| `NEEDED-FROM-DAD.md` (kept on the maintainer's computer, not on GitHub) | Questions and items the site owner needs to answer or supply | When a question comes up or is answered |
| [logs/](logs/) | Dated notes from reviews and work sessions | After each review or larger piece of work |

## How the site works

- It is plain HTML, CSS and JavaScript. There is no build step.
- Pushing to the `main` branch publishes the site through GitHub Pages, using `.github/workflows/static.yml`.
- `navbar.html` and `footer.html` are loaded into every page, so a menu or footer change is made once.
- Styles are in `css/styles.css`.
- `script/site.js` is used by every page. It highlights the open page in the menu, stops videos when the tab changes, and runs the photo galleries.
- `script/script.js` is used by the homepage only.
- A gallery photo needs only the `gallery-thumb` class, its `src` and a description. The enlarged view opens the same file.
- Contact form submissions are sent through FormSubmit to the secretariat mailbox.
- `assets/icons/` holds the icons shown when someone saves the site to a phone home screen. `site.webmanifest` tells Android which ones to use.
- Partner event pages have a hidden "Event details for Google" block in the `<head>`. It must match the date and venue shown on the page.
- `googlee7166ff0dcb6ce21.html` proves to Google Search Console who owns the site. Do not delete, rename or edit it, or access to Search Console is lost.

| Pages | Files |
|---|---|
| Main pages | `index.html`, `about.html`, `contact-us.html`, `thank-you.html`, `data-protection-notice.html`, `404.html` (shown for wrong addresses) |
| AIBotics events | `aibotics-YEAR.html` |
| Go-Digital webinars | `go-digital-YEAR.html` |
| Partner events by year | `aib-partner-YEAR.html` |
| Single partner events | `aib-partner-YEAR-EVENT.html` |

## Adding a page

1. Copy the closest existing page.
2. In its `<head>`, update the title, the description and every `og:` tag, and the page address in `canonical` and `og:url`.
3. For the link preview, use `assets/social/aibotics.jpg`, or add a 1200-pixel-wide image to `assets/social/`.
4. Add the page to `sitemap.xml`, and link to it from the menu or its year page.
5. For a partner event, set the date and venue at the top. In the "Event details for Google" block, update the name, description, dates, venue, address, picture and page address. Leave the block out for online-only events or if the date is not confirmed. At the bottom, update the previous and next links, here and on the events either side.
6. Keep covers to 1200 pixels wide and photos to 1600, saved as JPEG.

## Keeping the records

1. Pick an item in `IMPROVEMENTS.md` and set its status to **In progress**.
2. Make the change and check it in a browser.
3. Add a line under **Unreleased** in `CHANGELOG.md`, with the item's ID.
4. Set the item to **Done** with the date.
5. After publishing, move the **Unreleased** lines in `CHANGELOG.md` under a heading with that date. Then delete the **Done** items from `IMPROVEMENTS.md`. The changelog and logs are the record of finished work.

Name log files `YYYY-MM-DD-short-title.md`.

**These files are public.** They are left out of the website, but anyone can read them in the public GitHub repository. Do not write passwords, private contact details or unannounced event plans here.
