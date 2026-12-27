# UIUX Studio

A Figma-like studio where the designs are real React components. You describe a change to an AI agent, the agent edits the files, and the canvas updates.

The product being designed lives in `src/project`. While that folder does not exist, the studio shows starter tokens and platforms, and empty UI Kit, Design, and Prototype sections.

## Run

```bash
npm install
npm run dev
```

| Task              | Command                 |
| ----------------- | ----------------------- |
| Type check        | `npm run typecheck`     |
| Lint              | `npm run lint`          |
| Format            | `npm run format`        |
| Check the designs | `npm run check:designs` |
| Production build  | `npm run build`         |
| All of the above  | `npm run check`         |

It needs Node.js 22.18 or newer. `check:designs` loads every canvas and renders every component and screen in each theme and language. It reports broken references, missing states, contrast below 4.5:1, and components that fail to render.

## Tech stack

| Library         | Used for                                                        |
| --------------- | --------------------------------------------------------------- |
| TypeScript      | All code, in strict mode                                        |
| React           | The studio, and every component and screen designed in it       |
| React Flow      | The canvas: zoom, pan, frames, flow arrows, overview map        |
| Redux Toolkit   | Mock state in prototypes, and studio preferences                |
| Tailwind CSS    | All styling. There are no `*.module.css` files                  |
| GSAP            | Timelines: canvas entrance, line drawing, easing playback       |
| Motion          | Interface state: active tabs, menus, panels, presses, icon swap |
| Lucide          | Icons                                                           |
| Vite and oxlint | Development server, build, and lint                             |

## What the studio shows

| Section       | Contents                                                    |
| ------------- | ----------------------------------------------------------- |
| Design System | Colors, contrast, typography, spacing, shape, motion, icons |
| UI Kit        | Components for each platform, built from the design system  |
| Design        | Components and screens, grouped by feature or user flow     |
| Prototype     | Working apps on mock state, at least one per platform       |

The side navigation lists the canvases of the open section. The top bar sets the resolution, language, and theme for every frame.

The bottom toolbar switches between two tools:

| Tool     | Key | What it does                                                                                                           |
| -------- | --- | ---------------------------------------------------------------------------------------------------------------------- |
| Select   | V   | Clicks pick frames and components, and frames can be dragged. The designs themselves do not react                      |
| Interact | I   | Clicks, typing, and scrolling reach the designs. A screen on a canvas has no state, so only prototypes respond in full |

UI Kit and Design start with Select, and prototypes with Interact. A prototype keeps its state when you switch, so you can bring it to the right moment and then pick a component. A maximized prototype is always interactive.

In a prototype, the button next to the title of a web or desktop app maximizes it to the browser window, at real size and without the canvas. The app keeps its state, and follows the window as you resize it. Press Esc to go back.

## Structure

```text
src/
├── studio/              The tool. The same for every project.
│   ├── sdk/             The only studio code a project may import
│   ├── app/             Entry point, routes, Tailwind theme (studio.css)
│   ├── shell/           Top bar, side navigation, preview controls
│   ├── canvas/          React Flow canvases, frames, inspector, layout
│   ├── empty/           Sections that have no canvases yet
│   ├── ui/              Buttons, menus, and tooltips used by the studio
│   ├── motion/          GSAP setup and shared Motion transitions
│   ├── selection/       Finds and outlines the component under the pointer
│   ├── preview/         Applies tokens, language, and resolution to a frame
│   ├── registry/        Finds the project, canvases, stories, and prototypes
│   ├── specimens/       Design System canvases, built from tokens
│   ├── starter/         Tokens and platforms used until a project exists
│   └── store/           Studio preferences, saved in the browser
└── project/             The product being designed. Add it for your domain.
    ├── project.config.ts
    ├── design-system/   Tokens and icons
    ├── platforms/       Device frame and resolutions for each platform
    ├── i18n/            Languages and messages
    ├── mocks/           Domain model and sample data
    ├── ui-kit/          shared, web, and mobile components
    ├── features/        Domain components and screens, grouped by feature
    └── prototype/       Redux Toolkit state and one app per role and platform
```

Lint fails if `project` imports anything from `studio` except `@studio/sdk`.

## Start a project

Create `src/project/project.config.ts` and export `project`. The studio finds it on its own, also while the development server is running.

```ts
import { defineProject } from '@studio/sdk'

export const project = defineProject({
  name: 'Product name',
  locales: [{ id: 'en', label: 'English', dir: 'ltr' }],
  platforms: [web, mobile],
  tokens,
})
```

`src/studio/starter` shows complete `tokens` and `platforms` values to copy.

## Design with an agent

1. In an empty section, choose **Copy prompt for agent**, paste it into your agent, and finish the sentence.
2. To change a design, click its frame and choose **Copy reference for agent**. It copies the file path, state, platform, resolution, theme, language, and canvas.
   To change one component, click the component itself. The panel shows its file, its place in the screen, and its text and simple props, and the same button copies a reference to that component. The names above the details select the components around it, and a click on the frame's title selects the frame.
3. The canvas updates when the agent saves the file.

Every canvas has its own address: `/ui-kit/<id>`, `/design/<id>`, or `/prototype/<id>`. Resolution, language, and theme are saved in the browser under the `localStorage` key `uiux-studio:<project name>`.

The studio knows where a component comes from because `scripts/tag-components.ts` adds the file path to every component declared at the top level of a `.tsx` file in `src/project`.

The studio has no chat box of its own. The agent runs in your editor or terminal.

## Add to the project

| To add      | Create                                                                                        |
| ----------- | --------------------------------------------------------------------------------------------- |
| A component | `Name.tsx` and `Name.stories.tsx` that exports `defineComponent`                              |
| A screen    | `NameScreen.tsx` and `NameScreen.stories.tsx` that exports `defineScreen` with its states     |
| A canvas    | A `defineCanvas` export in any `*.canvas.ts`. Items refer to files by path from `src/project` |
| A prototype | A `definePrototype` export in any `*.prototype.ts`                                            |
| A language  | An entry in `locales` and its messages, read through `createTranslator`                       |
| A platform  | A `definePlatform` file, an entry in `project.config.ts`, a type scale, and a `ui-kit` folder |

Stories are the default export of their file. A component takes the width of its story only with `layout: 'stack'`; otherwise it shrinks to its content.

## Component rules

- One component per file. Build from the bottom up: tokens, UI kit, feature components, screens.
- Screens receive data and callbacks as props. Canvases pass mocks and prototypes pass Redux state, so both show the same screen.
- A canvas holds at most 8 screens. Only the open canvas is loaded, and screens outside the view are not rendered.
- Take all interface text from the translator. Mock content can stay in one language.

## Styling rules

Every frame provides the project tokens as CSS variables. Use them through Tailwind, never as raw values:

| Token      | Tailwind class                                            |
| ---------- | --------------------------------------------------------- |
| Color      | `bg-(--color-primary)`, `text-(--color-text-muted)`       |
| Spacing    | `p-(--space-4)`, `gap-(--space-2)`                        |
| Type style | `[font:var(--type-body)]`                                 |
| Radius     | `rounded-md`, which follows the project's own `md` radius |
| Elevation  | `shadow-(--elevation-raised)`                             |
| Motion     | `[transition:opacity_var(--motion-fast)]`                 |

- Token names become kebab-case: `textMuted` is `--color-text-muted`.
- For responsive layouts use `@min-[720px]/preview:grid-cols-2`. Classes such as `md:` measure the studio window, not the frame.
- Use logical classes such as `ps-4`, `me-2`, and `text-start`, so right-to-left languages work.
- On phones, the studio draws the status bar and home bar over the screen. Pad with `pt-(--safe-top)` and `pb-(--safe-bottom)`; both are zero elsewhere.
- Do not use `sticky` or `fixed`: the canvas is zoomed, and they land in the wrong place. To keep a bar in view, give the screen `h-(--preview-height)`, a grid, and one scrolling area with `auto-rows-max`.
- `studio-*` colors, such as `bg-studio-panel`, belong to the studio. Do not use them in a project.

## Motion rules

- Use Motion for anything tied to React state: enter and exit, layout changes, presses.
- Use GSAP for sequences with several steps, drawn lines, and playback. In the studio, import it from `studio/motion/gsap.ts`, which registers the plugins.
- One tool per element. Never animate the same property with both.
- Moving a prototype to full window size uses the browser's own `animate`, because it leaves no styles behind.
- Animate opacity and transforms. Never animate the React Flow node itself, because React Flow owns its position.
- Respect reduced motion. Motion components inside the studio do so already. In studio code, wrap GSAP timelines in `withFullMotion`; in a project, use `gsap.matchMedia`.

## Studio design

The studio stays neutral so the product's colors stand out. Its one accent is the blue that print designers use for marks that are not part of the artwork: selection, crop marks, flow arrows, and the canvas grid. The colors, shadows, and typeface are set in `src/studio/app/studio.css`, for light and dark themes.
