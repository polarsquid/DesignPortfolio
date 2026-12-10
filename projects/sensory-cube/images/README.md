# Photos for the sensory cube

Name each photo after its shot number on the page, then save it here as a JPG. Each one replaces its placeholder automatically.

| File | Shot |
|---|---|
| cover.jpg | Thumbnail for the landing page (4:3), usually the same as S16 |
| S01.jpg | Fabric swatches fanned out, top-down |
| S02.jpg | Reference toys or mood board |
| S03.jpg | First sketches |
| S04.jpg | Trims and notions |
| S05.jpg | Paper pattern pieces, top-down |
| S06.jpg | Fabric cut out and laid in order |
| S07–S09.jpg | Prototype V1, V2, V3 |
| S10–S15.jpg | Construction sequence |
| S16.jpg | Hero: three-quarter view of the finished cube |
| S17.jpg | Macro of a seam and tag |
| S18.jpg | In use (hands only) |
| S19.jpg | Flat lay of everything |

**Size:** export around 1600 px on the long side at about 80% JPEG quality. That's roughly 200–400 KB each and keeps the page fast.

**Adding a photo slot:** in `../cube-index.html`, copy one `<figure class="ph" ...>...</figure>` block, give it a new file name (for example `images/S10b.jpg`) and a new caption. The grid adds rows as needed, and the card grows.

**Removing a slot:** delete its `<figure>` block.

**Changing columns or shape:** change `style="--c:3"` on the surrounding `<div class="grid">` to set the number of columns. Add `style="--ar:1"` to a figure for a square photo, or `--ar:3/4` for portrait.
