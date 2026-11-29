# Portfolio icon assets

Technology brand SVGs are downloaded unchanged from [Devicon](https://github.com/devicons/devicon), pinned to commit `32fe1d3b3f36ad11f90ab94f7db59738139c2bf6`. These are original-color variants from that collection, rather than custom redrawings. Logo trademarks belong to their respective owners.

`csub.svg` is the unchanged white university logo downloaded directly from [CSUB's official website](https://www.csub.edu/_resources/images/csub-logo-header.svg). It is displayed on the dark education card at its original proportions. CSUB's logo is university brand artwork and is not covered by the Devicon or Bootstrap Icons licenses. See [CSUB's visual identity guidance](https://www.csub.edu/brand/university-visual-identity/logos.shtml).

SQL uses the generic database icon; Email and Resume use envelope and document icons from [Bootstrap Icons v1.11.3](https://github.com/twbs/icons/tree/v1.11.3). SQL, email, and resume documents have no single official brand logo.

`llnl.svg` is the LLNL logo downloaded unchanged from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lawrence_Livermore_National_Laboratory_logo.svg), where the author is identified as Lawrence Livermore National Laboratory. It is separate from the Devicon collection. The Plot-A-Thon logo at `../images/plot-a-thon-logo.png` is downloaded unchanged from [CSU Channel Islands' event page](https://www.csuci.edu/student-life/writing-center/events.html), using its [official PNG](https://www.csuci.edu/student-life/writing-center/plot-a-thon/plotathon-logo.png). These organization logos are not covered by the bundled icon-collection licenses.

- `DEVICON-LICENSE.txt` and `BOOTSTRAP-ICONS-LICENSE.txt` contain the upstream MIT licenses.
- `sources.json` records each download URL and SHA-256 checksum.
- Project badges also use Jupyter, Vite, and Socket.io SVGs from the same pinned Devicon release. DaisyUI and TMDB use [Simple Icons](https://github.com/simple-icons/simple-icons); its upstream license is included as `SIMPLE-ICONS-LICENSE.txt`. Their download URLs and exact file checksums are recorded in `sources.json`.
- `llnl-mark.svg` isolates the symbol from `llnl.svg` (first rectangle and path), retaining its original geometry and colors with a fitted viewBox.
- SVG files are served locally and require no icon CDN, font package, or JavaScript.
- Skill labels and contact text supply accessible names, so adjacent images use empty alt text to avoid repetition.
- Dark artwork is displayed on a light plate without recoloring. Only the generic Email and Resume glyphs are inverted in CSS for contrast.
