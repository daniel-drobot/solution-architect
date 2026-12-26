---
name: architecture-docs-writer
description: Use when creating, editing, extending, or reviewing software architecture documentation based on the C4 model, including system context, container, component, and code pages and their diagrams, or when the user asks to document a system's architecture or to update the docs after an architecture change.
---

# Architecture Docs Writer

C4 documentation describes one software system at up to four levels of zoom: system context, containers, components, and code. Each level answers one question, and a reader stops when theirs is answered.

## Normative requirements

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **NOT RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in RFC 2119 and RFC 8174 only when they appear in all capitals.

## Template

The template is in this skill's [template](template) folder. The agent **MUST** copy files from it rather than recreate them, and **MUST NOT** change the template itself.

| Level          | Question                                               | Template file, relative to `template/`                                | Diagram in the page's `diagrams/` |
| -------------- | ------------------------------------------------------ | --------------------------------------------------------------------- | --------------------------------- |
| 1. Context     | Who uses the system, and what does it depend on?       | `system-context.md`                                                   | `system-context`                  |
| 2. Containers  | Which applications and data stores work together?      | `system-context.md`, section `Containers`                             | `containers`                      |
| 3. Components  | How does one container divide its work?                | `containers/{container}/{container-name}.md`                          | `components`                      |
| 4. Code        | How does one component implement a critical rule?      | `containers/{container}/components/{component}/{component}.md`        | `code`                            |
| 4. Abstraction | Why does one class, function, or schema work this way? | `containers/{container}/components/{component}/code/{abstraction}.md` |                                   |

`README.md` is the entry page. In the project's copy, the agent **MUST**:

- change the title to `{System name} — Architecture`;
- link the numbered list to the pages that exist, and drop the levels that are not documented;
- remove the `Adapt the templates` section;
- in `Maintain the diagrams`, remove the sentences about starter layouts and about folders that do not exist.

## C4 terms

- A **person** is a role that uses the system, not a named individual.
- A **software system** delivers value to its users. An **external system** is one that the documented system uses or serves but does not own.
- A **container** is something that runs or stores data: a web app, an API, a worker, a database, a queue, a bucket. It is not necessarily a Docker container. A library or a module is not a container.
- A **component** is a group of related functionality behind an interface, inside one container. It is not deployed separately.
- **Code** is the classes, functions, interfaces, or tables that implement one component.

Each diagram **MUST** stay at its own level: no components in the container diagram, and no containers or protocols in the context diagram. People, external systems, and neighboring containers **MAY** appear outside the boundary where the documented element interacts with them.

## Choose the levels

- The system context and the containers are **REQUIRED**.
- A container **SHOULD** get a page when the sources name its components or say more about it than its rows in the container tables can hold. Otherwise, the rows are enough.
- A component **SHOULD** get a page when it enforces a rule, handles failures, or hides a decision that the reader needs to know.
- The code level **MUST** describe code that exists. Before the code is written, a critical rule and its worked example belong in the component page's `Key behavior`, and the `Code` section is removed. Once the code exists, move the worked example to the abstraction page.
- The agent **SHOULD NOT** document a level only to make the set complete.

## Files

- The agent **MUST** read the project's existing architecture docs, ADRs, and relevant code before writing.
- Documentation **MUST** go in the project's existing architecture folder. If there is none, the agent **SHOULD** create `docs/architecture/`. If it is unclear which system or project the docs belong to, the agent **MUST** ask.
- One tree documents one software system.
- Folder and file names **MUST** be the element's name in kebab-case: the **Orders API** container is `containers/orders-api/orders-api.md`.
- If the existing docs follow another structure, the agent **MUST** keep that structure, and **MUST NOT** migrate it to this template unless the user asks.

## Content

- Elements, responsibilities, technologies, protocols, and reasons **MUST** come from the user or the project's files. The agent **MUST NOT** invent them.
- Numbers in a worked example **MAY** be made up if the text calls them illustrative.
- The agent **MAY** infer a fact that the sources imply, such as which component calls another. It **MUST** list every inference in its reply, including names it chose.
- `Design choice` **MUST** state a reason that the sources give. If they give none, write a TODO.
- When information is missing, the agent **SHOULD** ask the user. If the user cannot answer or be reached, it **MUST** write `TODO: <what is missing>` in the place where the answer belongs, and list every TODO in its reply. In a diagram, a short form such as `TODO: protocol` is enough. If it is unknown which element takes part in a relationship, leave the relationship out of the diagram and its table, and write the TODO in `Boundary` or `System boundary`.
- Every `{...}` placeholder **MUST** be replaced. Braces that belong to the content, such as `/orders/{id}`, stay.
- The agent **MUST** keep the template's headings, their order, and its table columns, and **MUST NOT** add sections. A section or table with nothing to describe **MUST** be removed together with its links; one with missing information gets a TODO instead.
- In the container table, `Kind` is `Application`, `Data store`, or `Queue`.
- An element **MUST** have the same name in the prose, tables, diagrams, links, and file names.
- Every relationship **MUST** read as a sentence from left to right: "Orders API — publishes OrderPlaced — Order events". `Uses` and `Calls` alone are too vague.
- An arrow **MUST** point from the element that starts the interaction. A worker that reads from a queue points to the queue.
- When an ADR explains a choice, the page **SHOULD** link to it instead of repeating its reasons.

## Diagrams

Each diagram is an HTML file and a PNG with the same name, in the `diagrams/` folder beside its page.

- The diagram and the tables below it **MUST** show the same elements and relationships, with the same actions and protocols. The component page's `Code` section has no relationship table, so the code diagram takes its arrows from `Collaborators` on the abstraction pages.
- The three-box layout is a starting point. The agent **MUST** add, move, and remove boxes and arrows to match the system, and set the SVG's `width`, `height`, `viewBox`, and background, and the page's `max-width`, to fit. Leave a gap between boxes of at least the label width plus 40 pixels.
- Colors **MUST** follow this table:

  | Diagram    | Dark blue `#124668`    | Mint `#ddf4ef`               | Gray `#e9eff4`                                |
  | ---------- | ---------------------- | ---------------------------- | --------------------------------------------- |
  | Context    | The documented system  |                              | People and external systems                   |
  | Containers | Applications           | Data stores and queues       | People and external systems                   |
  | Components | Components with a page | Other components             | People, containers, and systems that interact |
  | Code       | Explained abstractions | Interfaces and collaborators | Entry points                                  |

- The agent **MUST** keep the title, the `C4 / 0N` label, the fonts, the `Download PNG` button, and its script.
- The key **MUST** explain every color, line style, and boundary that the diagram uses, and nothing else. The template's key covers only some of them: replace `Focus` with what dark blue stands for, and add the missing colors.
- When a diagram no longer fits about 12 boxes, the agent **SHOULD** split it by user goal rather than shrink the text.

### Render the PNG

After every change to a diagram's HTML, the agent **MUST** regenerate its PNG. It **MUST NOT** leave a PNG copied from the template.

Rendering the page itself would also capture its gray background and the button, so render only the SVG, with the SVG's own width and height. `docs_renderer` is in the `bin` folder of the `docs-renderer` skill, which also lists the binary for each system. Use its full path, and any temporary folder:

```bash
{ printf '<!doctype html><meta charset="utf-8"><style>body{margin:0}svg{display:block}</style>'
  sed -n '/<svg/,/<\/svg>/p' diagrams/containers.html; } > "$TMPDIR/containers.html"
docs_renderer-macos html "$TMPDIR/containers.html" -o diagrams/containers.png --width 1360 --height 456
```

If `docs_renderer` is unavailable, open the HTML in a browser and use **Download PNG**. If neither works, the agent **MUST** tell the user which PNGs are out of date.

The agent **MUST** open every PNG it renders, fix overlapping or cut-off text, labels on borders, and arrows that cross boxes, and render again.

## Editing existing docs

1. Find every place that mentions the changed element: search the whole tree for its name, its file name, and its anchors, including the HTML diagrams.
2. Update every level that shows it. A new external system appears in both the context and the container views; a new container appears in the container view and in the pages of the containers that interact with it.
3. When an element is renamed, rename its folder and files, and fix the links to and from them. When it is removed, delete its page, rows, boxes, and arrows.
4. Render the changed diagrams.

Edits **MUST** be limited to what the user requested and what this skill requires as a result. If the docs and the code disagree on something else, the agent **MUST** report it rather than fix it silently. The same applies to older pages that break this skill's rules in places the request does not touch.

If the change is a decision between alternatives, the agent **SHOULD** offer to record it as an ADR.

## Before finishing

The agent **MUST** confirm that:

- no template placeholder or template PNG remains;
- every relative link, anchor, and image resolves, including the links back to parent pages;
- each diagram matches its tables, and each PNG matches its HTML;
- after a rename or removal, the old name is gone from the whole tree.

The reply **MUST** list the TODOs, the inferences, and the template sections or levels left out. TODOs **SHOULD** be grouped by page, with those that block a design decision first.
