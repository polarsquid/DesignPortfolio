# TS-001 Sensory Cube

The project page for the Sensory Cube, in the **canvas** format: the case study is laid out as cards on a large canvas that you drag and zoom around, with the 3D scan of the cube floating in the middle. On phones it opens as a normal scrolling list instead.

## Files in this folder

| File | What it does |
|---|---|
| `cube-index.html` | The page itself: **all the text**, the cards, the photo slots and the 3D object. This is the file to edit for any wording. |
| `cube.css` | The look that is special to this page: the top bar, the dotted canvas, the cards, the floating 3D object, the cube net, the pattern drawing, the spec table and the list view. |
| `cube.js` | Makes the canvas work: drag to pan, scroll or pinch to zoom, the section buttons in the top bar, the arrow, `+`, `-` and `0` keys, and the List view / Canvas view button. It also opens the page centred on the 3D object. |
| `splat.js` | The 3D view of the cube. Loads the Gaussian splat with Spark and three.js, frames it, lets you drag to orbit, and slowly spins it. If the file can't load, it shows a generated placeholder cube instead and says why in the status line. |
| `images/` | Photos for this project. Its `README.md` has the shot list (`cover.jpg`, `S01.jpg` to `S19.jpg`) and the recommended size. |
| `splat/` | The 3D scan, `SensoryCube.sog`. To use a different file, save it here and change `data-splat="splat/…"` in `cube-index.html`. |
| `README.md` | This file. |

### Shared files it also uses

These live outside this folder and are used by every page on the site, so a change there changes everything:

| File | What it does |
|---|---|
| `../../css/tokens.css` | Colours (light and dark), spacing, corner radii and fonts from the style guide. |
| `../../css/components.css` | Buttons, chips, the live dot, part numbers and the project card. |
| `../../css/site.css` | General layout, including the photo slots (`.ph`) and photo grids (`.grid`). |
| `../../js/photos.js` | Swaps each photo placeholder for the real photo once the file exists in `images/`. |
| `../../assets/logo/` | The logo in the top bar (dark version for light mode, light version for dark mode). |

## Where to find things in `cube-index.html`

- **Title, intro, caption and specs:** the first card, `<section class="cl" id="overview">`. The specs (Role, For, Size, Materials, Duration) are the `<dt>` and `<dd>` pairs.
- **Each case-study card:** search for its id: `id="brief"`, `id="research"`, `id="faces"`, `id="pattern"`, `id="prototypes"`, `id="construction"`, `id="specs"`, `id="final"`, `id="reflection"`. In each one:
  - `<span class="ts-label">` is the small label (e.g. "01 — Brief")
  - `<h2>` is the heading, `<h3>` a subheading
  - `<p>` is a paragraph
  - `<figcaption>` is the caption under a photo
- **The orange "Sample copy…" badge:** at the top of the Brief card. Delete that `<span class="sample">…</span>` line once your own text is in.
- **The 3D object:** `<section class="cl" id="object">`. The "W ___ mm" and "H ___ mm" dimension labels and the "The object" heading are here.
- **Section buttons in the top bar:** the `<button class="ts-chip" data-go="…">` lines near the top. Change the button text if you rename a section, but leave the `data-go` value alone: it must match the card's `id`.
- **What search engines show:** `<meta name="description" content="…">` at the very top.

**Somewhere else:** the cube's card on the homepage (title, "Soft goods / 2026") is in `../../index.html`, in the `<a class="ts-card" href="projects/sensory-cube/cube-index.html">` block.

**Tip:** only change the words between the tags. Leave the `<…>` parts, the `class` and `id` values and the quote marks as they are, and the layout stays intact.

## Common changes

**Add a photo:** save it in `images/` with the shot number shown on its placeholder (e.g. `S05.jpg`). It replaces the placeholder automatically.

**Add a photo slot:** copy one `<figure class="ph" …>…</figure>` block, give it a new file name (e.g. `images/S10b.jpg`) and a new caption. The grid adds rows as needed and the card grows.

**Change a grid's columns or a photo's shape:** change `style="--c:3"` on the surrounding `<div class="grid">` for the number of columns. Add `style="--ar:1"` to a figure for a square photo, or `--ar:3/4` for portrait.

**Move a card on the canvas:** the canvas has five columns, each a `<div class="col" style="width:…px">`. Cut a whole `<section class="cl" …>…</section>` block and paste it into another column, or into a different position in the same one. The 3D object sits alone in the middle column.

**Change a column's width:** edit the `width` in its `<div class="col" style="width:…px">`.

**Add a new card:** copy a whole `<section class="cl" id="…">` block, give it a new `id`, and add a matching button to the top bar: `<button class="ts-chip" data-go="your-id">Name</button>`. To set where it appears in list view (on phones), add a line like `#your-id{order:12}` near the end of `cube.css`.

## Preview on your computer

Browsers block the 3D file on `file://` pages, so run a small local server from the main `DesignPortfolio` folder:

```
python -m http.server 8000
```

Then open http://localhost:8000/projects/sensory-cube/cube-index.html.
