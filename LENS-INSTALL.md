# Through My Lens — update and publishing guide

## Install once

1. Extract the ZIP. Upload `lens.html` (replace existing) and `lens-item.html` (new) into the root of your existing GitHub Pages repository.
2. Open its `assets` folder and upload `lens.css`, `lens.js`, and `lens.json`. Keep all existing files, including `site.js`, `style.css`, `cv.pdf`, and the Research Showcase files.
3. Optionally upload `assets/media/lens-entry-examples.json` to `assets/media/` for reference. Do not replace the entire assets folder.
4. Commit changes. Visit the existing Through My Lens tab after Pages deploys. For a local preview, run `python -m http.server 8000` at the website root and open `http://localhost:8000/lens.html`; opening via file:// cannot load JSON in most browsers.

The update assumes Research Showcase is already installed. If not, install it too (or remove its navigation link from the two new HTML files). The new files reuse the existing theme/navigation script and stylesheet. They work under both a project subdirectory and a user-site root. The live gallery data starts empty; no sample entries are published. If you have already added personal content by hand, copy it into the new JSON format before replacing lens.html. Do not overwrite a populated lens.json when reinstalling.

## Add content repeatedly

Upload the files to a unique folder, e.g. `assets/media/kansas-sunset/`. In GitHub's browser editor, new folders can be created using Add file > Create new file and entering a path such as `kansas-sunset/README.md` while inside `assets/media`; commit and then upload the media inside that folder. Alternatively, drag folders from your computer into the upload screen or use Git.

Edit `assets/lens.json` using the pencil icon. It is a JSON array: keep the outer square brackets; put a comma between entry objects (not after the last one). Copy a matching object from `assets/media/lens-entry-examples.json`, change the details, use a unique ID, and commit. The card, detail page, category and date ordering are automatic. You can repeat indefinitely within hosting limits. Do not put private files in a public repository.

Category values: `photography`, `videography`, `travel`, `stories`. Required: unique `id`, `title`, `category`. Recommended: ISO date YYYY-MM-DD, summary, cover, location. Optional: story (string or array of paragraphs), media (array), links (array with label and url). If cover is omitted, the first image or video poster is used; otherwise an icon appears. `media` types: `image` (src, caption, optional alt), `video` (src, optional poster, caption), `youtube` (videoId, caption). MP4 with H.264/AAC is a good browser-compatible format; large videos are better embedded from YouTube (public or unlisted, embedding enabled). Unlisted videos are visible to anyone who has the link. For YouTube, use the 11-character video ID, not the full URL. The samples are placeholders; replace every path with a real uploaded file. Local paths are relative to the website root, including assets/media/; do not start with a slash. Use the exact case of each filename. The photo viewer supports keyboard left/right and Escape, and previous/next buttons.

The JSON file controls only Through My Lens. Research Showcase uses assets/showcase.json independently. Use the existing shared site.js for navigation and theme. No HTML changes are necessary for new entries.
