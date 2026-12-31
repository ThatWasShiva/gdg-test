# Changes & Improvements Log

**Author:** ThatWasShiva (`rudrajaiker1@gmail.com`)  
**Repository:** `gdg-sjcem/GDG_26-27-`

---
## 2026-12-31 — Social Links (`ac61bbf`, Mayuresh-Dasure)

- **Join section (`sections/join/join.data.js`):** Added the GitHub, LinkedIn and Instagram links.
- **Pending:** Official GDG Chapter link is still empty.

## 2026-12-31 — Section Cleanup & Hash Navigation (`0379c8b`)

- **Removed Impact section:** Deleted `sections/impact/` (`impact.js`, `impact.md`) and removed its slot and script from `index.html`.
- **Navigation & docs cleanup:** Removed `'impact'` from the header navigation list (`sections/header/header.js`), and removed Impact entries from `project.md` and `README.md`.
- **Safe hash scrolling:** Updated `shared/fade.js` to use `document.getElementById(location.hash.slice(1))` instead of `$(location.hash)` when jumping to URL hash anchors on load.
- **Formatting:** Reformatted `index.html` and `shared/fade.js` for readability.

## 2026-12-31 — Micro-Interactions & Saved Theme (`710f028`)

- **Sliding event filter pill (`sections/events/events.css`, `events.js`, `events.md`):**
  - Added a single animated highlight pill (`.events-pill`) that smoothly glides and resizes behind the selected filter button (**All Events**, **Upcoming**, **Past Recaps**).
  - Preserved existing filtering and `aria-pressed` behavior.
  - Snaps into alignment on load, window `resize`, and `document.fonts.ready`.
  - Adjusted spacing/padding for phone widths (~390px) and disabled transition for `prefers-reduced-motion`.
- **Theme toggle squash animation (`sections/header/header.css`, `header.js`, `header.md`):**
  - Added `@keyframes header-squash` (`0.22s`) so the `#theme` button squashes and springs back on every click, including rapid repeated clicks.
  - Disabled animation for `prefers-reduced-motion`.
- **Pre-paint saved theme (`shared/theme.js`, `index.html`, `header.js`, `header.md`):**
  - Created external script `shared/theme.js` (no inline script, CSP-safe) loaded in `<head>` before stylesheets to prevent a flash of the wrong theme.
  - Saves light/dark preference in `localStorage` and falls back to `prefers-color-scheme` when unset or when `localStorage` is blocked (`try/catch`).
  - Synced `#theme` icon (`☀` / `☾`) with the active theme.
- **Theme crossfade timing (`shared/base.css`):** Added `::view-transition-old(root)` / `::view-transition-new(root)` duration (`1.2s`).

## 2026-12-30 — Website Audit Fixes (`2e35cca`)

- **Team tree layout (`sections/team/team.css`):** Added `max-width: 100%` to `.node`, switched `.kids` from fixed 3 columns to `grid-auto-flow: column; grid-auto-columns: 1fr` (and `grid-auto-flow: row` on mobile) so a 4th member stays aligned with the tree line.
- **Events recap link (`sections/events/events.js`):** Removed the dead "View Recap" button on past events; only upcoming events show the **Register** button.
- **Particle performance (`sections/hero/hero.js`):** Capped particle count to `Math.min(120, W * H / 12000 | 0)` for smoother rendering on phones.
- **Theme persistence (`sections/header/header.js`):** Saved theme choice in `localStorage` with `prefers-color-scheme` fallback.
- **Removed leftover topic chips (`sections/hero/hero.js`, `hero.css`, `hero.md`):** Deleted commented-out chip code, the empty `.chips` element, and chip references in `hero.md`.
- **Print styles (`shared/base.css`):** Added `@media print{.js .fade{opacity:1}}` so unscrolled sections remain visible when printing.
- **Optimized team images (`assets/images/team-*.jpeg`):** Resized all 5 team button images from ~720px wide (27–35 KB) to 200px wide (6.8–8.4 KB).
- **Removed empty stylesheet:** Deleted `sections/impact/impact.css` and removed its `<link>` from `index.html` and mention in `sections/impact/impact.md`.

## 2026-12-28 — Initial Website & Documentation (`a8686c4`, `4de5396`)

- Built the initial single-page GDG on Campus SJCEM (2026–27) site in plain HTML, CSS, and JavaScript (`index.html`, `shared/`, `sections/`, `assets/`).
- Implemented light/dark mode toggle, full-page circular particle background with pointer repulsion, interactive team tree, event category filters, scroll fade animations, and responsive mobile layout.
- Added `README.md`, `CONTRIBUTING.md`, `project.md`, and per-section documentation.
