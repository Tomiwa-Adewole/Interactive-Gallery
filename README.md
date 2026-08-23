# Interactive Gallery

A responsive photo gallery with category-based filtering and a popup lightbox effect built with plain JavaScript.

## Overview

This project is a simple front-end gallery that lets users:

- browse images in a clean grid layout
- filter images by category
- click any image to open a larger preview in a popup
- move between images using previous and next controls

## Tech Stack

- HTML
- CSS
- JavaScript

## Features

- Category filter buttons
- Responsive image grid
- Lightbox popup with close and navigation controls
- Keyboard support for Escape, Left Arrow, and Right Arrow
- Lightweight, no frameworks required

## Project Structure

- `index.html` — page layout and gallery content
- `style.css` — layout and popup styling
- `script.js` — filtering, popup behavior, and navigation logic
- `README.md` — project documentation

## Run Locally

Open `index.html` directly in the browser, or start a local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How to Use

1. Open the page in a browser.
2. Click a category button such as All, Nature, People, or Abstract.
3. Click any visible image to open the lightbox.
4. Use the Close button or keyboard arrows to navigate.

## Learning Purpose

This project demonstrates core front-end concepts such as:

- DOM selection
- event listeners
- class toggling
- filtering visible content
- building a reusable popup UI
