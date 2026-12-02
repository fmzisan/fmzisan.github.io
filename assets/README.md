# Adding research showcase content

1. In this folder, create a subfolder for the entry (e.g. `qcar`). Upload the photos, video, cover image, or interactive HTML into it.
2. Edit `assets/showcase.json` in the repository. This is the only content file to edit. Copy a suitable object from `assets/showcase/entry-examples.json`, replace all sample text, paths, date and ID, and paste it into the array. Keep the square brackets and put commas between entries (not after the last one). IDs must be unique.
3. Commit changes. Cards are sorted newest-first, and category filters and detail pages update automatically.

Category keys: `simulations`, `lab`, `visualizations`, `videos`. Required: `id`, `title`, `category`. Recommended: `date` (YYYY-MM-DD), `summary`, `cover`, `coverAlt`, `description`, `tags`, `media`, `links`. All media paths are relative to the website root (no leading slash). `media` accepts image, video (MP4/WebM), youtube (11-character videoId), or interactive (local HTML with scripts; sandboxed; prefer self-contained demos). Multiple media per entry are supported. Remove unused example media objects. Use YouTube for large videos; GitHub browser upload has a 25 MB per-file limit. Do not upload confidential or unpublished material without permission.

Preview via `python -m http.server 8000` in the website root, then open `http://localhost:8000/showcase.html`. No actual media is included.
