# Aditya Parit — Portfolio

Plain HTML/CSS/JS. Images are WebP with metadata stripped.

## Editing

**Edit files in `src/`, then run the build.**

    ./build.sh

`src/app.js`, `src/data.js` and `src/styles.css` are the readable sources. The build minifies them
(terser for JS, lightningcss for CSS, both run through `npx`, so Node.js is the only requirement) into
`app.js`, `data.js` and `styles.css` in the site root, which is what `index.html` and the live site load.
Never edit the root copies by hand: the next build overwrites them. Commit both `src/` and the built files.

## Run locally

    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy

GitHub Pages serves `main` from the repository root at https://adityaparit02.github.io.
Build, commit and push to `main` to publish.

## License

All rights reserved. See [LICENSE](LICENSE).
