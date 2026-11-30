# RITCH — Creative Developer Portfolio

A JSON-driven personal portfolio built with HTML5, CSS3, and vanilla JavaScript.

## Folder structure

- `index.html` — semantic page structure and content placeholders
- `data/portfolio.json` — portfolio content (the supplied JSON, unchanged)
- `css/style.css` — layout, visual design, and responsive styles
- `js/script.js` — fetch, dynamic rendering, error handling, and interactions
- `images/` — add your project preview images here

## Run locally

Because the website uses `fetch()`, do not open `index.html` directly with `file://`.

1. Open this folder in Visual Studio Code.
2. Run it with the Live Server extension.
3. Open the local URL provided by Live Server.

## Images to add

Place your profile image at the project root as `image.jpg`, matching the JSON path.
Add these project images in the `images` folder:
- `portfolio.jpg`
- `pos.jpg`
- `risawa.jpg`

If an image is not present yet, the page displays a styled fallback instead of a broken image icon.

## JavaScript features

1. Responsive mobile navigation
2. Dark/light theme toggle
3. Project category filter
4. Back-to-top button
5. Active navigation section indicator

## GitHub Pages

Keep `index.html`, `data`, `css`, `js`, and `images` in the repository root. The JSON and image paths are relative so the project can run under a GitHub Pages repository subpath.

## Credits

- Design direction inspired by the reference image supplied by the portfolio owner.
- Typography: DM Sans and Oswald, loaded from Google Fonts.
- Built using HTML5, CSS3, and vanilla JavaScript.
