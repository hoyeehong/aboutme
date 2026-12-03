# yh-site: personal portfolio
Plain HTML/CSS. No frameworks, no build step, no JS.
Deploy: push to main, GitHub Actions publishes to GitHub Pages.

## Conventions
- Site files live in public/.
- Three pages: index.html, projects.html, skills.html. Every page carries the
  same header nav and links to its siblings by filename.
- Current work and contact live on index.html; nav reaches them via
  index.html#current and the contact block at the foot of the page.
- Each page's main section is id="main", the skip-link target.
- Keep it responsive; no horizontal scroll at 375px.
