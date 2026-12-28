# GDG on Campus SJCEM Website (2026–27)

Official one-page website for **Google Developer Groups (GDG) on Campus — St. John College of Engineering and Management** for the 2026–27 term.

Built with plain **HTML, CSS, and JavaScript** — no frameworks, installs, or build step required.

## Features

- Light and dark mode toggle
- Full-page animated circular particle background with pointer repulsion
- Interactive team tree view on click
- Event category filters
- Smooth scroll fade-in/out animations
- Responsive desktop and mobile layout

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/gdg-sjcem/GDG_26-27-.git
   cd GDG_26-27-
   ```
2. Open `index.html` directly in your browser, **or** serve it locally:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## Project Structure

```text
├── index.html          # Entry point; loads styles, section slots, and scripts in order
├── shared/             # Shared styles and utilities (base.css, utils.js, fade.js)
├── sections/           # One folder per page section (js, css, md, and optional data.js)
│   ├── header/
│   ├── hero/
│   ├── about/
│   ├── team/
│   ├── events/
│   ├── impact/
│   ├── join/
│   └── footer/
├── assets/images/      # Site images and photos
├── CONTRIBUTING.md     # Team workflow and coding guidelines
└── project.md          # Section ownership and pre-launch checklist
```

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before making changes:

- Do not push directly to `main`; create a feature branch and open a pull request.
- Keep edits scoped to your section folder (ask before editing `shared/` or `index.html`).
- Prefix new CSS classes with your section name (e.g., `.events-banner`).
- Wrap section JavaScript inside `{ }` blocks to avoid global name clashes.
- Test on desktop, mobile, light mode, and dark mode before opening a PR.

## Pre-Launch Checklist

See [project.md](project.md) for section owners and remaining pre-launch tasks.
