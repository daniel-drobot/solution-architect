# Styles, fonts, diagrams, and charts from CDNs

Every URL here is pinned to a version that was rendered or loaded successfully. To use a package that is not listed, get its current version first, then request the file you want:

```bash
curl -s 'https://data.jsdelivr.com/v1/packages/npm/<package>/resolved'
curl -s 'https://data.jsdelivr.com/v1/packages/npm/<package>@<version>?structure=flat'
```

## Styles

| Library     | Load                                                                                                     | Good for                                                           |
| ----------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Tailwind v4 | `<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5"></script>`                        | Custom layouts; works with DESIGN.md classes                       |
| daisyUI     | `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/daisyui@5.8.3/daisyui.css">`                  | Cards, badges, tables, and stats on top of Tailwind                |
| Bootstrap   | `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">` | Grids, tables, and components without Tailwind                     |
| Pico        | `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2.1.1/css/pico.min.css">`       | Good-looking plain HTML with no classes                            |
| Open Props  | `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/open-props@1.7.23/open-props.min.css">`       | Ready-made CSS variables for colors, shadows, sizes, and gradients |

With Tailwind v4, customize the theme in the page: `<style type="text/tailwindcss">@theme { --color-brand: #0f766e; }</style>`.

## Fonts

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono&display=block"
/>
```

| Use                  | Google Fonts families                                                   |
| -------------------- | ----------------------------------------------------------------------- |
| Diagrams, interfaces | Inter, IBM Plex Sans, Geist, Roboto                                     |
| Presentation titles  | Manrope, Plus Jakarta Sans, Space Grotesk, Sora                         |
| Long documents       | Source Serif 4, Lora, Merriweather, IBM Plex Serif                      |
| Code                 | JetBrains Mono, IBM Plex Mono, Fira Code                                |
| Many scripts         | Noto Sans, Noto Serif, and their regional versions such as Noto Sans JP |

`https://fonts.bunny.net/css?family=inter:400,600` serves the same families without Google.

## Diagrams

| Need                                                  | Use                                                                                                                                    |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Cloud or architecture diagram with exact placement    | Plain HTML and SVG, from [the example](../examples/architecture-diagram.html)                                                          |
| Flowchart, sequence, ER, state, class, Gantt, C4      | Mermaid                                                                                                                                |
| Many nodes that need automatic placement, own drawing | ELK: `https://cdn.jsdelivr.net/npm/elkjs@0.12.2/lib/elk.bundled.js`                                                                    |
| Graphviz DOT source                                   | Viz.js: `https://cdn.jsdelivr.net/npm/@viz-js/viz@3.32.0/dist/viz-global.js`                                                           |
| Networks and dependency graphs                        | Cytoscape.js: `https://cdn.jsdelivr.net/npm/cytoscape@3.35.1/dist/cytoscape.min.js`                                                    |
| Sankey and custom data graphics                       | D3: `https://cdn.jsdelivr.net/npm/d3@7.9.2/dist/d3.min.js`, then `https://cdn.jsdelivr.net/npm/d3-sankey@0.12.3/dist/d3-sankey.min.js` |
| Hand-drawn look                                       | Rough.js: `https://cdn.jsdelivr.net/npm/roughjs@4.6.6/bundled/rough.js`                                                                |

Do not use LeaderLine for arrows: it fails when a page is opened from a file. The architecture example draws its own.

### Mermaid

Mermaid 13 no longer draws icons on its own. The `mermaid-max` build includes icon and ELK layout support:

```html
<div id="diagram"></div>
<script type="text/plain" id="source">
  flowchart LR
    pod@{ icon: "k8s:pod", form: "rounded", label: "Orders", h: 60 } -->|HTTPS| api[Billing API]
    api --> db[(PostgreSQL)]
</script>
<script type="module">
  import mermaid from "https://cdn.jsdelivr.net/npm/@mermaid-js/mermaid-max@13.0.0/dist/mermaid-max.esm.min.mjs";

  const iconPack = (name, icons) => ({
    name,
    loader: () =>
      fetch(`https://api.iconify.design/${name}.json?icons=${icons}`).then(
        (response) => response.json(),
      ),
  });
  mermaid.registerIconPacks([iconPack("k8s", "pod")]);
  mermaid.initialize({ startOnLoad: false, theme: "neutral", layout: "elk" });

  const source = document.getElementById("source").textContent.trim();
  const { svg } = await mermaid.render("rendered", source);
  document.getElementById("diagram").innerHTML = svg;
</script>
```

- Use `mermaid.render()` as shown. With icons, `mermaid.run()` can fail with `NOT_LOADED`.
- List every icon that the diagram uses in its pack, separated by commas.
- Mermaid removes gradients, so AWS icons from `logos` turn black. For AWS diagrams, use the HTML example with theSVG icons.

## Charts

| Library    | URL                                                                                                                                        | Turn animation off                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| ECharts    | `https://cdn.jsdelivr.net/npm/echarts@6.1.0/dist/echarts.min.js`                                                                           | `animation: false` in the option            |
| Chart.js   | `https://cdn.jsdelivr.net/npm/chart.js@4.6.4/dist/chart.umd.min.js`                                                                        | `options: { animation: false }`             |
| ApexCharts | `https://cdn.jsdelivr.net/npm/apexcharts@8.10.1/dist/apexcharts.min.js`                                                                    | `chart: { animations: { enabled: false } }` |
| Plotly     | `https://cdn.jsdelivr.net/npm/plotly.js-dist-min@4.4.0/plotly.min.js`                                                                      | Not animated; pass `{ staticPlot: true }`   |
| Vega-Lite  | `https://cdn.jsdelivr.net/npm/vega@6.4.4`, `https://cdn.jsdelivr.net/npm/vega-lite@6.5.0`, `https://cdn.jsdelivr.net/npm/vega-embed@8.0.0` | Not animated                                |

ECharts is the best default: it covers most chart types and draws SVG with `echarts.init(element, null, { renderer: "svg" })`. The [presentation example](../examples/presentation.html) shows it. Chart.js draws only on canvas, so its charts are images in a PDF. Give every chart container an explicit width and height.

## Code and formulas

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.13.0/styles/github.min.css"
/>
<script src="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.13.0/highlight.min.js"></script>
<script>
  hljs.highlightAll();
</script>

<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/katex@0.19.2/dist/katex.min.css"
/>
<script src="https://cdn.jsdelivr.net/npm/katex@0.19.2/dist/katex.min.js"></script>
<script>
  katex.render("E = mc^2", document.getElementById("formula"));
</script>
```

Code blocks in Markdown files are highlighted by the tool itself.
