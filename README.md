# Abdullah Abdelfattah El-Saadi Yassin — Personal Portfolio

A responsive, five-page personal portfolio built for the Web Workshop assignment using HTML5, CSS3, and vanilla JavaScript.

## Student information
- **Name:** Abdullah Abdelfattah El-Saadi Yassin
- **Academic ID:** 2520611
- **University:** Borg El Arab Technological University
- **Department:** Information Technology

## Pages
- `index.html` — Home page and selected work.
- `about.html` — Academic profile, technical interests, and personal approach.
- `projects.html` — Searchable and filterable project list.
- `project-detail.html` — Featured project overview.
- `contact.html` — Contact form with JavaScript validation.

## Features
- Shared responsive navigation and footer on every page.
- Distinct page titles and meta descriptions.
- Mobile navigation menu.
- Light/dark theme preference saved with `localStorage`.
- Project category filters and live search.
- Interactive tabs on the About page.
- Contact form validation with field-level error messages and a success message.
- CSS Grid and Flexbox layouts; no downloaded website template.

## Project structure
```text
abdullah-portfolio/
├── index.html
├── about.html
├── projects.html
├── project-detail.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   └── form-validation.js
├── images/
│   ├── robot.jpg
│   ├── esp32-cam.jpg
│   └── portfolio.jpg
└── README.md
```

## Run locally
Open `index.html` in a modern browser. No build tools or backend are required.

## Publish with GitHub Pages
1. Create a public GitHub repository.
2. Upload the contents of this folder to the repository root (not the parent folder).
3. Open **Settings → Pages**.
4. Under the build and deployment section, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site and copy the live URL.

## Notes
The contact form validates the entered data and saves a local copy in the visitor's browser using `localStorage`. It does not send email because this assignment does not include a backend.
