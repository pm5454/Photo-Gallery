# Photo Gallery

A responsive photo gallery built for the CMPS 570 Software Architecture final project.

## Live website

https://pm5454.github.io/Photo-Gallery/

## Features

- 30 photographs from Lorem Picsum
- Native image lazy loading using loading="lazy"
- Click a photograph to open a larger version
- Previous and next buttons
- Left/right arrow key navigation and Escape to close
- Responsive layout for desktop, tablet, and phone screens

## Screenshot

[Photo gallery](gallery.png)

## Architecture

The app runs in the browser without an application server or database.

- index.html defines the page structure and enlarged-photo dialog.
- style.css controls the grid, responsive layout, and appearance.
- script.js creates the photo elements and handles viewer interactions.
- Lorem Picsum supplies thumbnails and larger images.
- GitHub Pages hosts the website.

## Quality attribute: Performance

Lazy loading defers image downloads for photographs farther from the
visible screen. Thumbnails are 640 × 480 pixels. Larger 1600 × 1200
images are requested only when a photograph is selected.

For comparison, ?mode=eager loads all thumbnails immediately.
The default mode and ?mode=lazy use lazy loading.

### Measured comparison

The comparison used Chrome at a 390 × 700 viewport, with browser cache
disabled and no network throttling. Both pages were observed at the top
without scrolling.

| Measurement | Before: eager | After: lazy |
|---|---:|---:|
| Requests | 63 | 17 |
| Transferred data | 1.5 MB | 358 kB |
| Network Finish | 637 ms | 492 ms |

The lazy-loading run recorded about 73% fewer initial requests and
approximately 76% less initial transferred data.

These are single-run observations, not guaranteed speed improvements.
Network Finish describes the recorded requests and does not mean all
deferred photos have loaded. Scrolling through the entire collection
can make total transferred data similar. Request counts include page
files and image redirects.

[Before: eager loading](before.png)

[After: lazy loading](after.png)

## How to use

Open the live website, scroll through the gallery, and select a photo.
Use Previous/Next or the arrow keys to navigate. Press Escape or Close
to return to the gallery.

## Tools and AI assistance

- HTML, CSS, and JavaScript
- GitHub browser editor and GitHub Pages
- Chrome Developer Tools for performance measurements
- Lorem Picsum for photographs: https://picsum.photos/
- OpenAI ChatGPT/Codex for code correction
