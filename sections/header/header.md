# Header

Owner: _to be assigned_

## What it does
Top bar: logo, navigation, theme button, Join button.

## Files
header.css, header.js, header.md

## How to edit
Nav link list is `pages` in header.js. The active link follows scrolling.

## Watch out
Nav ids must match section ids. Theme works through `data-t` on `<html>`, loaded before paint by `shared/theme.js` (external script for CSP) and saved in `localStorage` with a `prefers-color-scheme` fallback. The `#theme` squash animation turns off for `prefers-reduced-motion`.
