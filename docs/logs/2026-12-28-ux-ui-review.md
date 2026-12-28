# UX and UI review, 28 December 2026

Second review of the site, covering layout, navigation, phones and accessibility. It looked at the local version, which includes changes not yet published. Findings are C-14, C-15, U-8 to U-18 and P-3 in [IMPROVEMENTS.md](../IMPROVEMENTS.md).

## How it was done

- Loaded all 28 pages in Chrome at phone size (390 x 844) and desktop size (1366 x 768). Each was measured, scanned with axe-core for accessibility problems, and captured as a screenshot. Phone-size scans covered the homepage only.
- Viewed the screenshots of the homepage, About, Contact and a sample of event pages.
- Checked each finding in the code, or with its own test, before listing it.

## What works well

- Only the homepage is too wide on a phone. The other 27 pages fit.
- Branding, headings and spacing are consistent across pages.
- Most text has enough contrast. The only real failures were the blue buttons on the three Go-Digital pages (U-17).

## Smaller accessibility points

- Calendar icons on three pages have no description.
- No page marks its main content, and heading levels skip on every page.
- The Contact and Data Protection Notice pages have no top-level heading.
- All 76 videos are named "YouTube video player" instead of by title.

## Not checked

- Real phones, Safari or Firefox.
- A video actually playing on after a tab switch. The code has nothing to stop it.
- Tests with real visitors.
