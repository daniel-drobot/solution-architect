# Studio SDK

A project imports only from `@studio/sdk`. The full types are in `src/studio/sdk/model.ts` and `tokens.ts`. A complete small project that uses all of this is in this skill's [example](../example) folder.

## Files the studio finds by itself

| File                            | Export                                                  |
| ------------------------------- | ------------------------------------------------------- |
| `src/project/project.config.ts` | Named `project`, made with `defineProject`              |
| `**/*.canvas.ts`                | Any number of named exports, each a `defineCanvas`      |
| `**/*.stories.tsx`              | **Default** export: `defineComponent` or `defineScreen` |
| `**/*.prototype.ts`             | Any number of named exports, each a `definePrototype`   |

Every export of a `*.canvas.ts` or `*.prototype.ts` file is read as a canvas or prototype, so export nothing else from them.

## Project

`defineProject({ name, locales, platforms, tokens })`

- `locales`: `{ id, label, dir: 'ltr' | 'rtl' }[]`. `label` is the language's own name. The first locale is the default.
- `platforms`: `definePlatform({ id, label, chrome, defaultResolution, resolutions })[]`. `chrome` is `'browser'`, `'phone'`, or `'window'` (a desktop app). Each resolution is `{ id, label, width, height }`, and `defaultResolution` is the `id` of one. Keep `label` to one short word, because the platform switch is narrow.

## Tokens

`defineTokens({ ... })`. All keys are required.

| Key             | Shape                                                          | CSS variable in a frame                |
| --------------- | -------------------------------------------------------------- | -------------------------------------- |
| `palette`       | family → shade → hex                                           | None. Shown in Design System only      |
| `colors`        | `light` and `dark`, with the same names → hex                  | `--color-text-muted` for `textMuted`   |
| `contrastPairs` | `{ label, foreground, background }[]`, names from `colors`     | None. Checked at 4.5:1 in both themes  |
| `fontFamilies`  | name → CSS font stack                                          | Used by the type styles                |
| `typography`    | platform `id` → name → `{ size, line, weight, family, usage }` | `--type-body`, for the `font` property |
| `spacing`       | step → number of pixels                                        | `--space-4`                            |
| `radius`        | name → number of pixels                                        | `--radius-md`, also as `rounded-md`    |
| `elevation`     | `light` and `dark`, name → CSS shadow                          | `--elevation-raised`                   |
| `motion`        | name → `'<duration> <easing>'`                                 | `--motion-fast`                        |

- Colors in `contrastPairs` must be six-digit hex.
- `motion` tokens are CSS strings. The Motion library needs numbers, so when a component uses it with a token's timing, keep the numbers in one `design-system/motion.ts` and build the token string from them.
- To use a web font, install its `@fontsource` package and import its CSS in `project.config.ts`. Check that the font covers the script of every locale, and name a second font in the stack for scripts that it lacks.

## Stories

```tsx
export default defineComponent({
  title,
  description,
  width,
  layout,
  variants: { Name: () => <X /> },
});
export default defineScreen({
  title,
  description,
  states: { "state name": () => <XScreen /> },
});
```

- `width` is a number of pixels, or `'viewport'` for the current resolution.
- `layout: 'stack'` puts variants under each other at the full story width. Without it, each variant shrinks to its content, and container queries inside it have no effect. Use `'stack'` for anything that fills its container, such as a field, a card, a list row, or a bar.

- State names appear next to the screen title above the frame. Keep them to about 12 characters, or they are cut on phone canvases.
- `usage` of a type style is also its sample text in Design System, so keep it to two or three words for large sizes.

- Declare components at the top level of their file, as `function Name` or `const Name = memo(…)`. The studio can then select them on the canvas and copy a reference to them.

## Canvases

`defineCanvas({ id, section, platform, group, title, order, rows, links })`

- `section`: `'system'`, `'ui-kit'`, or `'design'`. `id` is unique within the section.
- `platform` puts the canvas on one platform. Set it for every `ui-kit` and `design` canvas. A flow that crosses platforms needs one canvas per platform; use `note` on a row to say where it continues. One prototype can show both.
- Give the web and mobile canvas of one subject the same `title`: the platform switch jumps to the canvas with the same title.
- `rows`: `{ title, note, items }[]`. An item is `{ id, ref, state }`. `ref` is the path from `src/project` without `.stories.tsx`, such as `features/loans/mobile/LoanScreen`. `state` is required for screens.
- `links`: `{ from, to, label }[]` between item ids on the same canvas. Links are drawn between screens only, from left to right.
- To show a step back, such as a cancelled request, repeat the two states in a second row with their own link.
- Canvases are listed by `order`, and those without one come last.
- A canvas holds at most 8 screens.

The studio draws colors, contrast, palette, typography, spacing, radius, elevation, and motion from the tokens. Icons need a canvas of the project, in `section: 'system'`, with `group: 'Foundations'` to list it with the others:

```ts
export const icons = defineCanvas({
  id: "icons",
  section: "system",
  group: "Foundations",
  title: "Icons",
  rows: [
    { title: "Icons", items: [{ id: "icons", ref: "design-system/Icons" }] },
  ],
});
```

## Prototypes

`definePrototype({ id, platform, group, title, hint, StateProvider, devices })`

- `devices`: `{ id, title, platform, App }[]`. All devices of one prototype share the state in `StateProvider`.
- Leave out `platform` when the devices are on different platforms.
- `App` must be `lazy(() => import('./App'))`, so that the screens load only when the prototype is opened.
- Devices on a `browser` or `window` platform can be maximized to the browser window. The app then gets the window's size, so it must work at any width, not only at the listed resolutions. Render menus and dialogs inside the screen, not in a portal to `document.body`, or they stay hidden behind the maximized app.
- `StateProvider` creates its store with `useState(createStore)`. Restart mounts it again, so a store at module level would keep the old state.

## Inside a component

- `createTranslator<Key>({ en, ar })` returns a `useTranslate` hook. `t('key', { name })` fills `{name}`, and isolates the value in right-to-left languages, so that a Latin name keeps its place.
- The translator has no plural forms. For a counted noun, choose between keys with `Intl.PluralRules`, or word the text so that the number stands alone.
- `usePreview()` gives `locale`, `theme`, `platform`, and `resolution`. Use it for `Intl` formatting, not for layout.
- Dates and numbers follow the locale through `Intl`. When digits must match something printed in Latin digits, such as a berth sign, use the locale `ar-u-nu-latn`, and let number fields accept both kinds of digits.
- `useScrollReset()` returns a ref that scrolls the device to the top when a screen appears.
- `--preview-height` is the height of the frame. `--safe-top` and `--safe-bottom` are the space that the phone's bars cover.

## Libraries

A project may import `react`, `react-redux`, `@reduxjs/toolkit`, `motion/react`, `lucide-react`, `gsap`, and `@gsap/react` directly. Use named imports, as in `import { gsap } from 'gsap'`, because lint rejects the default one. A GSAP timeline that starts with the component:

```tsx
gsap.registerPlugin(useGSAP);

useGSAP(
  () => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline()
        .from("[data-step]", { autoAlpha: 0, y: 12, stagger: 0.08 });
    });
  },
  { scope: root },
);
```
