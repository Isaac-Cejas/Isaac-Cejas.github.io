# Isaac Cejas Engineering Portfolio

This is a static portfolio built with HTML, CSS, and browser JavaScript. It has no server, build step, or required paid service. GitHub Pages can publish the files directly after the repository is made public and Pages is enabled.

## Pages

- `index.html` — home page and keyboard, touch, and button controlled project carousel
- `portfolio.html` — five case studies and additional engineering work
- `project.html?id=...` — project detail view driven by `assets/js/projects.js`
- `about.html` — experience, education, and areas of practice
- `resume.html` — readable resume with print and save support

## Update the site

Edit project copy and metadata in `assets/js/projects.js`. Place approved images and media in `assets/images/` or `assets/video/`, then update the matching project entry. Keep the PPE demo in its original frame and use `object-fit: contain` for video.

To preview locally, open `index.html` in a browser. For navigation that uses query strings, use any static file server from the repository folder. There are no package installs.

## Deployment

The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages on pushes to `main`. GitHub Pages on a free account requires a public repository. Keep this repository private during development and review; making it public and enabling the live page are separate final steps that require Isaac's approval.

## Project scope

Claims in the case studies are limited to the work and project stage recorded in the portfolio notes. The HIWIN page separates mechanical work from robot programming and PLC controls, and the PPE page does not claim obstacle avoidance or a measured accuracy result.
