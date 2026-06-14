# HIBIKI Website

Static multi-page website for HIBIKI, a Japanese personal training and body conditioning brand. The site presents HIBIKI's services, training flow, staff/blog content, pricing, contact information, privacy policy, and recruitment details.

## Project Overview

This project is built as a plain HTML/CSS website with Tailwind CSS utilities. Each page is a standalone HTML file that shares common layout patterns such as the desktop navigation, mobile menu overlay, floating reservation links, contact call-to-action, and footer.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home page with hero, method intro, points, menu preview, voices, staff, locations, blog/news, and contact CTA. |
| `about.html` | About HIBIKI, unique method, company information, and representative message. |
| `flow.html` | Usage flow and FAQ. |
| `menu.html` | Service menu and pricing details. |
| `staff.html` | Staff blog / staff content listing. |
| `contact.html` | Contact and reservation form page. |
| `privacy.html` | Privacy policy. |
| `recruit.html` | Recruitment page with work style, career path, desired profile, and job information. |

## Tech Stack

- HTML5
- Tailwind CSS v4
- Vanilla JavaScript for the mobile menu and submenu toggles
- Swiper CDN on the home page for carousel behavior
- Static image/SVG assets stored in `assets/`

## Folder Structure

```text
.
+-- assets/             # Images, SVGs, icons, logos, and decorative assets
+-- dist/
|   +-- output.css      # Generated Tailwind CSS used by every HTML page
+-- index.css           # Tailwind input file
+-- index.html          # Home page
+-- about.html
+-- flow.html
+-- menu.html
+-- staff.html
+-- contact.html
+-- privacy.html
+-- recruit.html
+-- package.json
+-- package-lock.json
```

## Getting Started

Install dependencies:

```bash
npm install
```

Build Tailwind CSS:

```bash
npx @tailwindcss/cli -i ./index.css -o ./dist/output.css
```

Watch CSS while editing:

```bash
npx @tailwindcss/cli -i ./index.css -o ./dist/output.css --watch
```

Open `index.html` in a browser, or serve the folder with any static file server.

Example:

```bash
npx serve .
```

## Development Notes

- All pages load the generated stylesheet from `./dist/output.css`.
- Most styling is written directly in HTML using Tailwind utility classes.
- `index.css` currently only imports Tailwind:

```css
@import "tailwindcss";
```

- The mobile menu JavaScript is repeated in each HTML page. If navigation behavior changes, update every page or move the shared script into a common JavaScript file.
- Header, footer, floating reservation buttons, and contact CTA markup are also repeated across pages. Keep these sections synchronized when making site-wide changes.
- The home page includes Swiper from a CDN:

```html
<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
```

## Assets

The `assets/` directory contains all visual materials used by the site, including:

- HIBIKI logo and footer logo
- Hero and section illustrations
- Menu, staff, career, location, and contact visuals
- Social/contact icons
- Sticky reservation button images

When replacing assets, keep filenames the same if possible to avoid updating references across multiple HTML files.

## Deployment

This is a static website, so it can be deployed to any static hosting provider, including:

- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- Any traditional web server

Before deploying, regenerate `dist/output.css` after HTML or class changes:

```bash
npx @tailwindcss/cli -i ./index.css -o ./dist/output.css
```

Then upload the HTML files, `assets/`, `dist/`, and package files if needed for future builds.

## Known Maintenance Items

- `package.json` does not currently define build or watch scripts. Consider adding scripts for easier CSS generation.
- The project has no automated tests.
- Navigation and footer markup are duplicated across pages.
- Several forms and CTA buttons are static in the HTML and may need backend/service integration before production use.
