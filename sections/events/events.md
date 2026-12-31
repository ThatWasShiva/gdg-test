# Events

Owner: _to be assigned_

## What it does
Event cards with All / Upcoming / Past filters and a sliding highlight pill behind the active tab.

## Files
events.css, events.data.js, events.js, events.md

## How to edit
Add a row to events.data.js and put its image in assets/images.

## Watch out
Upcoming or Past is worked out from the date (YYYY-MM-DD). The sliding pill snaps on load, resize, and font load, and disables its transition for `prefers-reduced-motion`.
