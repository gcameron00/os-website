# Implementation Plan

This plan covers the initial build of the OS lecture site and the
incremental work that follows. The first pass is intentionally
self-contained: a single deck, hand-authored slides, and a small amount of
JavaScript to drive navigation.

## Goals

- Feel like sitting in on a university lecture, not browsing a website.
- Cover the requested arc, in order:
  1. What an operating system is.
  2. Where the OS sits in the machine, relative to memory, storage, I/O,
     and applications. Illustrated.
  3. Window management and memory management.
  4. A brief history.
  5. Today's main computer operating systems.
  6. Operating systems in consumer devices — phones, tablets, smart
     speakers, TVs.
- No citations, no homework, no marketing voice.
- Static hosting on Cloudflare Pages with no build step.

## Non-goals (for the first build)

- A CMS or content collections. Slides are authored directly in HTML.
- Multi-language support. English only for now.
- Analytics or third-party scripts.
- Accounts, progress saving across devices, or a backend of any kind.

## Architecture

A single HTML file (`index.html`) holds the deck. Each slide is a
`<section class="slide">`. A second HTML page (`/about/`) explains the
purpose of the site.

`main.js` discovers slides at load time, wires up keyboard and touch
navigation, draws a progress bar, and maintains a slide index in the
URL hash so that links to a specific slide work.

`styles.css` defines the stage — a full-viewport area in which slides
animate in and out — plus typography, illustration colours, and the
progress chrome. It uses CSS custom properties and `color-scheme: light
dark` so the page adapts to the operating system's theme.

Illustrations are inline SVG. They live in the HTML so they pick up CSS
variables and remain editable as code rather than binary assets.

### Why no framework

The deck is short and the interactions are minimal. A framework would
add weight, a build step, and a deployment surface without buying
anything for a project of this size. Vanilla HTML/CSS/JS keeps the
source readable, the load time tiny, and the hosting trivial.

## Slide inventory

| # | Slide                          | Notes                                  |
|---|--------------------------------|----------------------------------------|
| 1 | Title                          | Cover; sets the tone                   |
| 2 | What we'll cover               | Lecture outline                        |
| 3 | What is an operating system?   | Plain-language definition              |
| 4 | The layered view               | Illustration: hardware → OS → apps     |
| 5 | Where the OS sits              | Big diagram: CPU, RAM, disk, I/O, apps |
| 6 | The kernel                     | The piece that has to be trusted       |
| 7 | Processes and multitasking     | Time-slicing illustration              |
| 8 | Window management              | Stacking, tiling, focus                |
| 9 | Memory management              | Virtual memory illustration            |
|10 | Storage and files              | File systems in one slide              |
|11 | A brief history                | Timeline: 1950s through today          |
|12 | Today's desktop & server OSes  | Windows, macOS, Linux, ChromeOS, BSD   |
|13 | OSes everywhere                | Phones, tablets, speakers, TVs, cars   |
|14 | Closing                        | "So when you press the power button…"  |

## Phased work

### Phase 1 — Initial build (this issue)

- README and About page.
- Slide deck with all sections above.
- Stage CSS, slide transitions, light/dark theme.
- Keyboard, touch, and click navigation.
- Progress bar and slide counter.
- Hash-based deep links (`/#5`).
- Inline SVG illustrations for the diagram-heavy slides.
- `_headers` for Cloudflare Pages (basic security + cache).

### Phase 2 — Polish

- An outline overlay (press `O`) listing all slides for jumping around.
- Print stylesheet so the deck reads cleanly on paper / as a PDF.
- Reduced-motion variant of slide transitions.
- A couple more illustrations (file system tree, device family photo).

### Phase 3 — Stretch

- Lightweight speaker notes view at `/#notes` that shows each slide with
  a paragraph of expanded narration below it.
- Optional ambient diagrams that animate when a slide is visible (e.g.
  the time-slicing diagram cycles through processes).
- Translations.

## Testing

There is no test framework. The checks that matter are:

- Visual review in light and dark mode at desktop, tablet, and phone
  widths.
- Keyboard navigation works without a mouse.
- The site is usable with JavaScript disabled — slides should still
  appear stacked vertically and be readable.
- Lighthouse pass for performance and accessibility on the deployed URL.

## Open questions

- Does the lecture want a spoken voiceover track per slide? Out of scope
  for now; revisit if requested.
- Should the deck auto-advance on a timer? Default is no; a viewer
  paging through a lecture should set their own pace.
