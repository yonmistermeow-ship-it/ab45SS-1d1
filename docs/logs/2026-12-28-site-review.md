# Site review, 28 December 2026

First full review of the site. No site files were changed. The resulting tasks are in [IMPROVEMENTS.md](../IMPROVEMENTS.md).

## Summary

The branding is consistent, the desktop pages checked display well, and the event archive is thorough. The main problems are a domain setting, the 2025 photo galleries, very large photos and outdated content.

## What was checked

- The code of the homepage and other main pages, the 2025 event pages, the shared menu and footer, the styles and the script.
- An automated check of every HTML page for missing files, titles, descriptions, image descriptions and total image size.
- The live domain: DNS, redirects and HTTPS certificates.
- Screenshots of the live homepage, 2025 partner events page and contact page.

## Findings

### Domain
| Address | Result |
|---|---|
| `https://www.aibotics.tech` | Works. Certificate covers `www.aibotics.tech` only and is valid to 5 February 2027. |
| `http://www.aibotics.tech` | Loads without redirecting to HTTPS. |
| `http://aibotics.tech` | Redirects to `www` when a GitHub address answers. |
| `https://aibotics.tech` | Certificate error. |

`aibotics.tech` has five DNS addresses. Four belong to GitHub Pages. The fifth, `66.96.163.134`, returned a page that loads a parked-domain ad site. It is probably also why GitHub has not issued a certificate for the address without `www`, but this is not confirmed.

### Galleries
Seven older galleries open the correct photos. The four 2025 partner event galleries do not: all 43 thumbnails point to 2024 BCT photos. Three of those pages are live, and the IRE page is not yet published.

### Image sizes
| Page | Images on the page |
|---|---|
| Robot World 2025 | 62.4 MB |
| Robot World 2024 | 16.4 MB |
| Partner events 2023 | 8.0 MB |
| AIBotics 2022 | 7.9 MB |
| IRE 2025 (not published) | 5.8 MB |
| AIBotics 2019 | 5.6 MB |
| Homepage | 5.2 MB |

The largest single photo is 10 MB. No page uses lazy loading.

### Links and page details
- No missing image or page files were found.
- No page has a search description or social preview tags.
- `sitemap.xml` and `robots.txt` both return 404.

## Not checked

- Sending a real contact form enquiry.
- Whether each YouTube video and external link still works.
- Real phones, or browsers other than Chrome.
- The wording of the Data Protection Notice.
