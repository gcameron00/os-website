# Operating Systems — A Short Lecture

A single-page, presentation-style website that explains what an operating
system is. The tone is that of a university lecture: clear, unhurried, and
free of citations or homework. There is no framework, no build step, and no
JavaScript dependency tree — just static HTML, CSS, and a small vanilla JS
file that drives slide navigation.

The site is intended to be hosted on **Cloudflare Pages**.

## What's in here

```
.
├── index.html              The lecture itself (slide deck)
├── about/
│   └── index.html          About this lecture
├── assets/
│   ├── css/styles.css      Stage, slides, typography, illustrations
│   ├── js/main.js          Slide navigation, keyboard/touch, progress
│   ├── favicon.svg
│   └── img/                Inline SVG illustrations are in the HTML;
│                           anything raster lives here
├── docs/
│   └── IMPLEMENTATION_PLAN.md
└── _headers                Cloudflare Pages caching/security headers
```

## Running locally

There is no toolchain. Open `index.html` in a browser, or serve the folder:

```sh
# Python (built in on most systems)
python3 -m http.server 8080
# Then visit http://localhost:8080
```

Any static file server will do. The site uses root-absolute paths
(`/assets/...`), so it expects to be served from the root of a domain or
under a path that rewrites accordingly.

## Navigating the lecture

| Action            | Keys                                  |
|-------------------|---------------------------------------|
| Next slide        | `→`, `Space`, `Page Down`, `N`        |
| Previous slide    | `←`, `Shift+Space`, `Page Up`, `P`    |
| First / last      | `Home` / `End`                        |
| Outline           | `O` or click the outline button       |
| Toggle theme      | `T`                                   |

On touch devices, swipe left or right.

## Deploying to Cloudflare Pages

1. Connect the repository to Cloudflare Pages.
2. Set the **build command** to *(none)*.
3. Set the **build output directory** to `/` (the repo root).
4. Deploy. Cloudflare will pick up `_headers` automatically.

There is no production build step. What you see in the repository is what
gets served.

## Editing the lecture

Each slide is a `<section class="slide">` element inside `index.html`. Add,
remove, or reorder slides freely; `main.js` discovers them at runtime, so
no JavaScript changes are needed for content edits. Illustrations are
inline SVGs so they scale crisply and respect the colour scheme.

## License

The text and illustrations in this lecture are released for educational
use. See the project's `LICENSE` file if one is added later.
