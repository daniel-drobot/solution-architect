---
name: docs-renderer
description: Use when rendering HTML to PNG, JPEG, or PDF, converting Markdown to PDF, or producing a visual deliverable from raw HTML, such as an architecture, cloud, network, or C4 diagram, a slide deck, a chart, a poster, or a printable specification. Also use when looking for CDN-hosted styles, fonts, charts, or Azure, AWS, Google Cloud, Kubernetes, and technology icons.
---

# Docs Renderer

`docs_renderer` opens a page in headless Chromium, waits for its scripts, styles, fonts, and images, and saves it as an image or a PDF. Anything a browser can draw can be a diagram, a deck, or a document.

## Normative requirements

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **NOT RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in RFC 2119 and RFC 8174 only when they appear in all capitals.

## Choose the input

| Deliverable                                      | Write    | Render with                 | Start from                                                                                                                                                                                                                                                  |
| ------------------------------------------------ | -------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Specification, report, or other long text        | Markdown | `md`                        |                                                                                                                                                                                                                                                             |
| Simple text slides                               | Markdown | `md --layout slides`        |                                                                                                                                                                                                                                                             |
| Designed slides with cards, charts, or diagrams  | HTML     | `html`, output `.pdf`       | [examples/slides.html](examples/slides.html)                                                                                                                                                                                                                |
| Architecture or cloud diagram with product icons | HTML     | `html`, output `.png`       | [examples/architecture-diagram.html](examples/architecture-diagram.html), or [examples/azure-infrastructure-diagram.html](examples/azure-infrastructure-diagram.html) ([PNG](examples/azure-infrastructure-diagram.png)) for nested groups and shared lines |
| Flowchart, sequence, ER, state, or C4 diagram    | HTML     | `html` with Mermaid         | [references/cdn-libraries.md](references/cdn-libraries.md#mermaid)                                                                                                                                                                                          |
| Chart                                            | HTML     | `html` with a chart library | [references/cdn-libraries.md](references/cdn-libraries.md#charts)                                                                                                                                                                                           |

For anything that needs icons, the agent **MUST** read [references/icons.md](references/icons.md) before writing image URLs. For any other library, it **MUST** read [references/cdn-libraries.md](references/cdn-libraries.md).

## Run it

The binaries are in this skill's `bin` folder:

- macOS: `bin/docs_renderer-macos`
- Windows (x86-64): `bin/docs_renderer-windows.exe`
- Linux (x86-64): `bin/docs_renderer-linux-x86_64`
- Linux (ARM64): `bin/docs_renderer-linux-arm64`

On Linux, `uname -m` prints `x86_64` or `aarch64` (ARM64). The Linux binaries need no system libraries, so they do not depend on the distribution. The examples below use the macOS name; replace it with the one for the current system.

```bash
docs_renderer-macos html diagram.html -o diagram.png --width 1600 --height 860
docs_renderer-macos html slides.html -o slides.pdf --design DESIGN.md
docs_renderer-macos md spec.md -o spec.pdf --design DESIGN.md
docs_renderer-macos md deck.md -o deck.pdf --layout slides
```

The output extension picks the format: `.png`, `.jpg`, `.jpeg`, or `.pdf`. Markdown renders only to PDF.

| Option             | Command | Default    | Use                                                                                 |
| ------------------ | ------- | ---------- | ----------------------------------------------------------------------------------- |
| `--design FILE`    | both    |            | Apply a DESIGN.md (see below)                                                       |
| `--width`          | `html`  | `1440`     | Viewport width in CSS pixels                                                        |
| `--height`         | `html`  | `900`      | Minimum image height; the image grows to fit a taller page                          |
| `--scale 1..4`     | `html`  | `2`        | Image pixels per CSS pixel; an image side cannot exceed 16384 pixels                |
| `--quality 1..100` | `html`  | `90`       | JPEG quality                                                                        |
| `--paper`          | `html`  | `a4`       | PDF size: `a4`, `letter`, or `full` for one page that fits everything               |
| `--layout`         | `md`    | `document` | `document` is A4 with page numbers; `slides` is 16:9 with a new slide at each `---` |
| `--timeout`        | both    | `30`       | Seconds to wait for the page                                                        |
| `--browser PATH`   | both    | detected   | Chromium-based browser to use                                                       |
| `--no-sandbox`     | both    | off        | Run the browser without its sandbox (see below)                                     |

The tool needs Chrome, Chromium, Edge, or a Playwright Chromium. If it finds none, the agent **MUST** ask the user before installing one.

### Linux containers and CI

Browsers refuse to start as root, and most containers block the browser's sandbox. The tool then stops with `add --no-sandbox`. That option removes the protection between the page and the machine, so the agent **MUST** use it only in a container or CI job, and only for pages it wrote or the user trusts. On a normal Linux desktop, fix the sandbox instead; on Debian, that is the `chromium-sandbox` package.

Slim images have few fonts. Link a web font in HTML, or pass a DESIGN.md for Markdown. Emoji and Chinese, Japanese, or Korean text need a web font or a system font package that covers them.

## DESIGN.md

If the project has a DESIGN.md, the agent **SHOULD** pass it with `--design`.

- **Markdown** takes its fonts, colors, and corner radii from it.
- **HTML** is not restyled. The page gets CSS variables (`--color-primary`, `--radius-md`, `--spacing-md`, `--font-body-md`, `--text-body-md`) and, if it loads Tailwind, matching classes such as `bg-primary`, `rounded-md`, `p-md`, and `text-body-md`. The page has to use them, and has to load the fonts itself. Give each variable a fallback: `var(--color-primary, #0f766e)`.

## Write HTML that renders well

- Give a diagram a fixed-size canvas, and pass the same `--width` and `--height`.
- For slides, set `@page { size: 1280px 720px; margin: 0 }`, and make each slide exactly that size with `break-after: page`.
- Pin an exact version in every npm or GitHub CDN URL. `@latest` can change the output later.
- Turn chart animations off, and prefer SVG over canvas output so that PDFs stay sharp.
- Use only what the content needs: one font family, one interface icon set, and one accent color besides the vendor colors.

For diagrams:

- Leave a gap between boxes of at least the label width plus 40 pixels. Keep labels off group borders and group titles; in the example, `bend` (0 to 1) moves an arrow's bend and its label.
- Align boxes on shared rows and columns, so that most arrows are straight.
- Give each line style one meaning, and explain it in a legend or subtitle.
- Put the product name under every vendor icon.

## Content

Everything in the output **MUST** come from the user or the project's files: components, protocols, relationships, and numbers. The agent **MUST NOT** add plausible details, such as a WAF, a port, or a metric, to make it look complete. Titles, captions, labels, and data in the examples are samples, and **MUST** be replaced or removed. Where the layout forces a choice the source does not settle, such as which cloud hosts a database, the agent **MUST** name that choice in its reply.

The agent **MUST NOT** put confidential names or data in the URL of a remote service, such as a placeholder or avatar generator.

## Check the result

After every render, the agent **MUST**:

1. Read the command's warnings. A `could not load` or `script error` warning means something is missing from the output even though the command succeeds. Fix it and render again.
2. Open the image and look at it. For a PDF, look at its pages; if they cannot be viewed, render the same HTML to PNG instead.
3. Fix overlapping or cut-off text, labels on borders, arrows that cross boxes, missing icons, and empty or overflowing pages, then render again.

| Symptom                                       | Cause and fix                                                                                               |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `could not load … (HTTP 404)`                 | The icon name or version was guessed. Look it up as described in [references/icons.md](references/icons.md) |
| `cannot start the browser … add --no-sandbox` | The browser runs as root or in a container. See [Linux containers and CI](#linux-containers-and-ci)         |
| Icon font shows words or empty squares        | The stylesheet did not load, or the class prefix is wrong for that set                                      |
| `still changing or loading after …`           | A request hangs or the page never stops changing. Remove the cause, or raise `--timeout`                    |
| Extra blank slide at the end                  | The last slide still has `break-after: page`, or a slide is taller than the page                            |
| Image has empty space at the bottom           | `--height` is larger than the content                                                                       |
| `over the browser's limit`                    | Lower `--scale`, or render to PDF                                                                           |
