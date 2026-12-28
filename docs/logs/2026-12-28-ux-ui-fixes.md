# UX and UI fixes, 28 December 2026

Covers items C-14, U-8 to U-17, P-3 and M-1 in [IMPROVEMENTS.md](../IMPROVEMENTS.md), found in the [UX and UI review](2026-12-28-ux-ui-review.md). Not yet committed or published.

## Results

| Measure | Before | After |
|---|---|---|
| Homepage width on a 390-pixel phone | up to 601 pixels | 390 pixels |
| Homepage length on a phone | about 14 screens | about 11 screens |
| 2023 partner events page | 8 MB | 0.7 MB |
| 2024 partner events page | 3.9 MB | 0.6 MB |
| 2025 partner events page | 1.8 MB | 0.4 MB |
| Homepage | 5.3 MB | 2.2 MB |

## Checks, in Chrome

- Opened all 116 gallery photos with the new Next button. Each showed the right photo, description and count. Previous, Close, the arrow keys and opening by keyboard also worked on all 11 galleries.
- Switching video tabs removes the playing video and puts a fresh copy in its place.
- The menu highlights the right item on eight pages tested.
- The slideshow arrows, photo buttons and timer work. With "reduce motion" on, the slideshow and background stay still.
- The contact form still selects the topic from a link, and its field names are unchanged. No enquiry was sent.
- No page is wider than the screen at phone or desktop size, and every local link and image exists.

## Not checked

- Real phones, Safari or Firefox.
- Sound from a playing video. The test confirmed the player is removed.

## Good to know

- Original photos and covers are in the Git history. To restore one: `git checkout 5e1dadb -- "path/to/file"`.
- If the IRE 2025 page is held back when publishing, also change the links to it on the BuildTech Asia 2025 and BCT 2025 pages.
- New items were added: C-16 and U-19.
