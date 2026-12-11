# Two Sea Studio — portfolio

A static site for GitHub Pages: plain HTML, CSS and JavaScript, with no build step. The look follows the Two Sea Studio style guide (warm greys, one orange signal colour, Inter Tight + IBM Plex Mono + Doto). Light is the default; dark mode follows the visitor's device setting.

```
index.html                      homepage: hero, discipline filter, project grid, contact
css/tokens.css                  colours (light + dark), spacing, radii, fonts — from the style guide
css/components.css              buttons, toggle, chips, slider, live dot, part numbers, project card
css/site.css                    page layout: header, footer, home, project pages, photo grids
js/photos.js                    swaps photo placeholders for real photos once the files exist
js/xray.js                      the X-ray lens on project cards (render on top, photo underneath)
js/filter.js                    the discipline filter on the homepage
js/project.js                   the 3D / Render / Photo switch on project pages
assets/logo/                    logo-ink.png (light mode) and logo-light.png (dark mode) — placeholder
projects/
  sensory-cube/
    cube-index.html             canvas format: drag and zoom around cards (list view on phones)
    cube.css                    the canvas styles
    cube.js                     pan, zoom, section links, list view
    splat.js                    3D view (Spark + three.js)
    images/                     photos (see images/README.md)
    splat/                      the Gaussian splat file
  porada-table/
    index.html                  scrolling format: featured panel, then the case study
    images/                     photos (see images/README.md)
.nojekyll                       tells GitHub Pages to serve files as they are
```

## Add a project

1. **Pick a format and copy it** to `projects/<your-project>/`:
   - **Scrolling page** (`porada-table/`): the featured panel at the top (info, stage, View / Specs / Jump to), then one `<section class="sec">` per step. The simplest to fill in.
   - **Canvas** (`sensory-cube/`): the same content as cards on a large canvas you drag and zoom around, with a list view for phones. Set each column's width on its `<div class="col">`, and give every card's section an id that matches a chip in the top bar.
   - Or make a fully custom page: just link the three shared CSS files.
2. **Part number:** the next free `TS-` number, in order, never reused.
3. **Card:** in `index.html`, copy the `<a class="ts-card">` block and change `href`, `data-discipline` (Objects, Soft goods, Graphics, Code or Photo), the photo path, the render, the part number, title and caption. Newest first.
4. **Render:** on the grid every project shows the same render style (plain stage background, light from top left, three-quarter view, soft contact shadow). Use your CAD render, a treated photo, or an inline SVG like the cube's.
5. **3D:** for CAD, export a small GLB; for soft or scanned objects, a Gaussian splat like the cube's. Without either, switch the stage to the photo by setting `data-view="photo"` on `.feature-stage` and remove the 3D layer.

## Publish on GitHub Pages

In the repository go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, then save. After a minute the site is live at `https://polarsquid.github.io/DesignPortfolio/`.

To preview on your own computer, run a small local server in this folder (browsers block some features on `file://` pages):

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Placeholders to fill in

`[CITY]`, `[YEAR]`, `[EMAIL]` and `[INSTAGRAM]` in `index.html`; size and duration on the Sensory Cube page; the sample case-study copy and photos (shot list in `projects/sensory-cube/images/README.md`, plus `cover.jpg` for the homepage card). The Porada Table page is a template: every `[bracket]`, the placeholder render and the photo slots (shot list in `projects/porada-table/images/README.md`).
