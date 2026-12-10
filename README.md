# Portfolio

A static site for GitHub Pages. You only need HTML, CSS and JavaScript, with no build step.

```
index.html                      landing page (project list)
css/site.css                    shared look: colours, fonts, bar, cards, photo slots
css/home.css                    landing page only
js/photos.js                    swaps photo placeholders for real photos
projects/
  sensory-cube/
    cube-index.html             the case study page (workbench canvas)
    cube.css                    layout for this page
    cube.js                     pan, zoom, section links, list view
    splat.js                    3D view (Spark + three.js)
    images/                     photos for this project (see images/README.md)
    splat/                      your Gaussian splat file goes here
.nojekyll                       tells GitHub Pages to serve files as they are
```

## Publish on GitHub Pages

1. Create a repository, for example `portfolio` (or `yourname.github.io` for a site at the root address).
2. Upload everything in this folder, keeping the folder structure.
3. In the repository go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://yourname.github.io/portfolio/`.

To preview on your own computer, run a small local server in this folder, because browsers block some features on `file://` pages:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Add photos

Save photos into `projects/sensory-cube/images/` using the shot numbers shown on the page, such as `S05.jpg`. Each one replaces its placeholder automatically. For more detail, including how to add or remove photo slots, see `projects/sensory-cube/images/README.md`.

Cards grow and shrink with their content, and the cards below them move to make room.

## Add the real splat

1. Export the cleaned capture from SuperSplat as `.sog` (smallest) or `.spz`.
2. Save it as `projects/sensory-cube/splat/cube.sog`.
3. In `projects/sensory-cube/cube-index.html`, find `data-splat=""` on the canvas and change it to `data-splat="splat/cube.sog"`.

If the cube appears upside down or tilted, change the line `mesh.quaternion.set(1,0,0,0)` in `splat.js`. Using `(0,0,0,1)` removes the flip. Keep splat files under about 25 MB, because GitHub warns above 50 MB and blocks files over 100 MB.

## Add another project

1. Copy `projects/sensory-cube` to `projects/new-name` and replace the content.
2. Rename its page after the project, for example `lamp-index.html`. Only the site's landing page is called `index.html`, so it can't be overwritten by accident.
3. On the landing page, copy the `<a class="proj">` block and point its `href` at the new page, for example `projects/lamp/lamp-index.html`.
