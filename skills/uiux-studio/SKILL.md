---
name: uiux-studio
description: 'Use when designing, prototyping, or changing the UI of a product, such as creating a design system, design tokens, a UI kit, screens, user flows, or a clickable prototype for web, mobile, or desktop, when setting up or editing a UIUX Studio project (React Flow canvas, `src/project`, `*.canvas.ts`, `*.stories.tsx`), or when the user pastes a frame reference such as "src/project/….tsx: … (screen), state: …".'
---

# UIUX Studio

UIUX Studio is a Figma-like canvas where every design is a real React component. The user describes what they need, the agent writes components with mock data, and the studio shows them as a design system, a UI kit, screens, and working prototypes. The user reviews the result in the browser and asks for changes.

## Normative requirements

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **NOT RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in RFC 2119 and RFC 8174 only when they appear in all capitals.

## What the skill contains

| Path                                   | Use                                                                                       |
| -------------------------------------- | ----------------------------------------------------------------------------------------- |
| [template](template)                   | The complete studio: React, React Flow, Redux Toolkit, Tailwind, GSAP, Motion, and Lucide |
| [example](example)                     | A small complete `src/project`: two platforms, two languages, one flow, one prototype     |
| [references/sdk.md](references/sdk.md) | Every contract of `@studio/sdk`, and the traps in it                                      |

The agent **MUST** read `references/sdk.md` and the example before writing its first project file. It **MUST NOT** change the files of this skill.

## Set up the studio

1. Look for an existing studio: a folder with `src/studio/sdk`. If there is one, use it, and go to [Change an existing design](#change-an-existing-design) or add to it.
2. Otherwise, copy the template, including its hidden files, to the folder that the user names, or to `uiux-studio/` in the project's root:

   ```bash
   cp -R "<skill>/template/." uiux-studio/
   ```

3. Run `npm install` there. Node.js 22.18 or newer is **REQUIRED**.
4. Start `npm run dev`, and give the user the address. The canvas updates as files are saved, so the user can follow the work.

The `src/studio` folder is the tool and is the same for every product. The agent **MUST** write only in `src/project`, and in `package.json` when it installs a font. If a design seems to need a change in `src/studio`, the agent **MUST** ask the user first.

The example shows structure, not style. The agent **MUST NOT** copy it into `src/project`, or reuse its palette, type, or layout.

## Understand the product first

The agent **MUST** read what the project already has: requirements (often in `docs/requirements/`), brand guidelines, existing UI code, and screenshots. An existing brand or design system **MUST** be followed, not replaced.

Before designing, these **MUST** be known. If the sources do not answer them, the agent **MUST** ask, all in one message, and suggest an answer for each:

- the product and its main job;
- the user roles, and the platform that each role uses;
- the languages;
- the first feature or flow to design.

If the user cannot be reached or says to decide, the agent **MUST** choose the smallest reasonable scope and list its assumptions in the reply. It **MUST NOT** add roles, platforms, or features that nobody asked for.

## Choose a direction

Before writing tokens, the agent **MUST** decide the points below, and tell the user the direction in two or three sentences. It continues without waiting, unless the user asked to approve it.

- **Subject**: what in the product's own world the design draws on, such as its materials, documents, signs, or instruments. If the same design would fit a product in another field, choose again.
- **Color**: one main color with a job, neutrals that suit it, and status colors that stay apart from it. Design light and dark as two palettes, not as an inversion.
- **Type**: a typeface that suits the subject and covers every language. The studio's own interface uses Mona Sans, so a product in Mona Sans looks like part of the tool.
- **Signature**: the one element that makes the product recognizable, placed where users do their main job. Everything around it stays quiet.
- **Conditions**: where and how each role works, such as outdoors, one-handed, or all day at a desk. They set density, target size, and contrast.

## Build from the bottom up

Work in this order, and run `npm run check` after each step, so that each layer stands on one that works:

1. **Design system**: `design-system/tokens.ts`, `platforms/`, `i18n/`, `project.config.ts`, and an icons canvas if the product uses icons.
2. **UI kit**: components for each platform, in `ui-kit/shared`, `ui-kit/web`, `ui-kit/mobile`. A component belongs in `shared` only if it looks and behaves the same on every platform. Build what the screens need, and nothing else.
3. **Features**: `features/{feature}/{platform}/`, or `features/{feature}/shared/` for parts that both platforms use, with the domain components and the screens built from them, and the canvases that show them.
4. **Prototype**: `prototype/`, with one app per role and platform, on Redux Toolkit mock state.

If the user asks for only one layer, build that layer and what it needs below it.

### Components

- One component per file, each in its own folder with its story. A small part that is used only inside one component **MAY** stay without a story.
- Screens **MUST** receive data and callbacks as props. Canvases pass mocks and prototypes pass Redux state, so the same screen serves both. A screen **MUST NOT** read a store.
- All styling uses Tailwind with the project's token variables, as in `bg-(--color-surface)`. The agent **MUST NOT** use raw colors, `*.module.css`, or `md:`-style breakpoints. Use `@min-[720px]/preview:` instead, which measures the frame. The studio's README lists the class for each kind of token.
- `sticky` and `fixed` **MUST NOT** be used, because the canvas is zoomed and they land in the wrong place. A screen with a bar that stays in view is `h-(--preview-height)`, a grid, and one scrolling area with `auto-rows-max`, which keeps its rows from shrinking over each other.
- Phone screens **MUST** pad with `pt-(--safe-top)` and `pb-(--safe-bottom)`.
- Use logical classes, such as `ps-4` and `text-start`. Icons that point in a reading direction mirror in right-to-left languages. Things that have a real position, such as a map, do not.
- All interface text goes through the translator. Mock names and titles **MAY** stay in one language.
- Buttons are `<button>`, fields have visible labels, and focus is visible. Touch targets are at least 44 px on phones. Color is never the only sign of a state. A control's border has at least 3:1 contrast, so it usually needs a stronger token than a divider.

### Screens and canvases

- Show the states that matter, not only the full one: empty, error, waiting, done, and long content where they can occur.
- Mock data **MUST** be plausible for the domain and vary in length. It **MUST NOT** contain real people, or claims about the real product, such as customer numbers.
- Never put all screens on one canvas. One feature or one user flow is one canvas with at most 8 screens, and a flow has links that say what the user does.
- An action that undoes the main one looks quieter, and does not take its place on the screen, where a second tap would hit it. Confirm only what cannot be undone.
- Use the same wording for an action everywhere: the button "Assign berth" leads to the message "Berth assigned".

### Prototypes

- Every platform that has screens **SHOULD** appear in a prototype. When roles work together, make one prototype that shows both sides; separate ones are needed only for journeys that make sense on one device.
- Every control that looks active **MUST** do something. Leave out what the prototype does not support.
- `hint` tells the user the first step to try.

### Motion

- Use Motion for changes of state: entering, leaving, moving, pressing. Use GSAP only for a sequence of several steps. Never animate one property with both.
- Animate opacity and transforms, and respect reduced motion. Motion components do so already; GSAP timelines go inside `gsap.matchMedia`.
- Motion shows what changed or where something went. One memorable moment is better than movement everywhere.

## Check the result

1. `npm run check` **MUST** pass. It covers formatting, lint, types, the build, and every canvas and story in each theme and language. It does not cover other resolutions, or the apps in a prototype. The agent **MUST NOT** silence a rule or remove a failing item to make it pass.
2. The checks cannot see. If a browser is available, the agent **MUST** look at every canvas it changed, and at the smallest and largest resolution, the dark theme, and each language for at least the main screens. Each canvas has its own address, and the settings are in `localStorage`; the studio's README describes both, for use with a headless browser. Look for cut or overlapping text, content under the phone's bars, sideways scrolling, and weak hierarchy.
3. Click through each prototype from start to end, including Restart and one error or empty case. Maximize web and desktop apps, and check that they use a wide window well.
4. Judge the design as a critic would: is the main action obvious in a second, does the signature carry the screen, and is there anything to remove? Improve it once more before showing it.

If no browser is available, the agent **MUST** say that nobody has looked at the design yet.

## Change an existing design

The user often pastes a reference copied from the studio, such as `src/project/features/loans/mobile/LoanScreen.tsx: Loan (screen), state: waiting, platform: Mobile, resolution: 402 × 874, theme: Dark, language: العربية, canvas: /design/mobile-renewal`. The path is the component to open, the canvas is where it is shown, and the rest is how the user saw it. Check the change in that same state, size, theme, and language.

A reference to one component says `(component)` and has its text, its simple props, and `inside:`, the screen or story that shows it, such as `src/project/ui-kit/shared/button/Button.tsx: Button (component), text: “Ask to renew”, inside: src/project/features/loans/mobile/LoanScreen.tsx, state: borrowed, …`. From a prototype, the reference has `device:` in place of `state:`. The user pointed at that one instance: a request about its text, place, or props is a change in the `inside` file or a component between the two, and a request about how it looks everywhere is a change in the component's own file.

1. Read the component, its story, and what it is built from.
2. Make the change at the lowest layer where it is true. If every button should change, change the kit's button or a token. If only this screen should, change the screen. If it is unclear which one the user means, ask; if they cannot be reached, change the narrower one and say so.
3. Search `src/project` for every use of what changed, and check those frames too.
4. Keep stories, canvases, mocks, and all languages in step. A new state gets a story state and a place on a canvas. After a rename or removal, no reference to the old name remains.

Changes **MUST** stay within what the user asked for. If something else looks wrong, report it.

## Before finishing

The reply **MUST** state:

- the address or command to open the studio, and what to look at first;
- the direction chosen, in two or three sentences, for a new design;
- what was checked, and what was not, such as a language that a native speaker has not reviewed;
- assumptions and invented content that the user should correct.

After a small change, say where to see it, what was checked, and what was assumed, in a few sentences.
