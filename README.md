# Sangit Nipurte — Professional Editable Portfolio

Modern static portfolio for GitHub Pages. HTML/CSS/JavaScript; no build step.

## Start
Open `index.html` in a browser, or run `python -m http.server 5500` and visit http://localhost:5500.

## Edit content
Click **Edit portfolio**. Edit text, add/remove entries, and upload profile or project images. Changes are saved in **this browser only** (localStorage) for preview. The editor is not an authenticated admin panel and does not modify GitHub automatically.

## Publish changes (important)
1. In the editor click **Export site content**. This downloads `content.js` and `portfolio-backup.json`.
2. Replace the repository's root `content.js` with the downloaded `content.js`.
3. The site will then display the exported content for all visitors after you commit/push. You can also place optimized images in `assets/` and set image paths in the editor, e.g. `assets/project1.webp` (recommended for larger images).
4. Add your CV as `assets/Sangit_Resume.pdf` and verify the resume button. The CV is not included in this ZIP; do not publish sensitive personal information unintentionally.
5. Run `git add .`, `git commit -m "Upgrade portfolio"`, and `git push origin main` from the cloned repository.
6. Check GitHub Settings > Pages for branch deployment configuration.

## Important
- Browser editor changes are local until exported and committed. Use Export frequently.
- Image uploads in the editor become base64 data in `content.js`, which can make files large. Prefer optimized image files in `assets/` and reference their paths for production.
- The edit button is visible to everyone; it only edits their own local browser draft, not your public GitHub content. Remove/hide the edit button in `index.html` if you don't want visitors to see it.
- Review dates, descriptions, links, and certificate statuses for accuracy before publishing.
- GitHub Pages is static: real admin authentication, cloud image uploads, and automatic remote saving require a backend/CMS.


## Admin login
See `ADMIN-SETUP.md` for Firebase setup. Public site: `/Personal-Portfolio/`; admin login: `/Personal-Portfolio/admin/`. Password change and logout are available after login. Content changes still require export and Git push.
