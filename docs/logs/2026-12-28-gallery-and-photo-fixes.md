# Gallery and photo fixes, 28 December 2026

Covers items G-1 and P-1 in [IMPROVEMENTS.md](../IMPROVEMENTS.md). Not yet committed or published.

## What was done

- **G-1:** corrected the `data-img` path on 43 thumbnails: BCT (8), BuildTech Asia (7), IRE (16) and Robot World (12), all 2025.
- **P-1:** shrunk the Robot World photos over 500 KB, 10 from 2025 and 6 from 2024. They are now at most 1600 pixels on the longest side, saved as JPEG at quality 82. File names did not change.
- **P-1:** added `loading="lazy"` to all 116 photos in the 11 galleries.

| Page | Images before | Images after |
|---|---|---|
| Robot World 2025 | 62.4 MB | 2.9 MB |
| Robot World 2024 | 16.4 MB | 3.3 MB |

Shrinking also removed the hidden camera data from those 16 photos.

## Checks

- Clicked all 43 thumbnails in Chrome. Each opened the matching photo.
- Opened all 116 gallery photos to confirm that none are damaged.
- Checked screenshots of both Robot World pages.

Early test runs showed some photos failing to load. The cause was the temporary test server, not the site: every photo loaded once the server was replaced.

## Getting the originals back

The full-size photos are in the Git history. To restore one, run:

`git checkout 5e1dadb -- "path/to/photo.jpg"`
