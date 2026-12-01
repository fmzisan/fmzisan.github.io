# Academic website — Md. Fahim Montasir Zisan

A responsive, nine-page static website for GitHub Pages. No build step or dependency is required to publish. All HTML, CSS and JavaScript run locally and on GitHub Pages. The site defaults to light mode; the theme switch remembers the visitor's preference.

## Preview on Windows / VS Code

1. Extract the ZIP into a folder, then open that folder in VS Code.
2. You can double-click `index.html` for a quick preview. For full functionality (including automatic CV detection), use a local HTTP server. In the VS Code terminal, run `py -m http.server 8000` (or `python -m http.server 8000`).
3. Open http://localhost:8000/ in a browser. Press Ctrl+C in the terminal to stop the server.

## Publish to GitHub Pages

1. Sign in to GitHub as `mdzisan23`.
2. Create a **public** repository named exactly `mdzisan23.github.io` (https://github.com/new). If you already have this repository, back up your existing files first.
3. Upload the contents of this folder (not the parent folder). Ensure `index.html`, the other HTML files and the `assets` folder are at the repository root. Include `.nojekyll` if possible.
4. In the repository's **Settings → Pages → Build and deployment**, select **Deploy from a branch**, then `main` and `/(root)`. Save.
5. After GitHub reports a successful deployment, your site will be available at https://mdzisan23.github.io/. The website is not published by this ZIP itself.

## Update your website

| Content | File to edit |
| --- | --- |
| Home and biography | index.html |
| Research focus, manuscripts under review and ongoing work | research.html |
| Papers and presentations | publications.html |
| Professional projects | projects.html |
| Employment, education, awards and skills | experience.html |
| News | news.html (also update the recent news on index.html) |
| Personal content | lens.html and content folders |
| CV | assets/cv.pdf |
| Contact and profiles | contact.html (also update homepage links) |
| Theme and design | assets/style.css |

For the HTML pages, duplicate an existing article or card and replace the text. You can edit directly in VS Code or GitHub's file editor. Commit changes to the publishing branch to update the live website. No server, accounts database, or external scripts are needed.

### Add the updated CV

Put your new PDF in `assets` with the exact filename `cv.pdf`. The CV page automatically enables its download button, open-PDF button and PDF preview when served via HTTP/HTTPS. Until then, the CV page displays a friendly placeholder. The older CV is intentionally not included in the public site. To preview your new PDF locally, use the local HTTP server above, not `file://`.

### Through My Lens

Four categories are prepared: Photography, Videography, Travel Diaries, and Stories & Reflections. No sample personal content is published. Use the HTML snippet in `templates/personal-entry.html` to create an entry, then add it inside the appropriate `<div class="lens-posts">` on `lens.html`. Replace the empty-state message after adding your first entry. Store photos or videos under `assets/media/`. Use descriptive alt text for images. For video, link to your YouTube or Vimeo video rather than uploading very large files. For long stories, use `templates/story-page.html` as a starting point, copy it to the repository root, and link to it from the appropriate entry. The templates are deliberately not live pages in the navigation.

### Editorial notes before publication

- Review the manuscript and research statuses and update them as they change.
- The professional project names and figures are based on the supplied information; check that you are permitted to disclose them publicly.
- The scholarship amount, CGPA and personal phone number are omitted from the HTML pages. The updated CV will be whatever PDF you supply.
- The supplied headshot is included. No stock pictures, fabricated posts or unpublished technical results are used.
- External publication/profile links are copied from the CV and supplied links; their destination availability has not been verified.
- No institutional logos, unconfirmed memberships or specific office address were added.
