---
name: requirements-docs-writer
description: Use when creating, editing, extending, splitting, or reviewing software project requirements, such as a software requirements specification (SRS), a PRD, scope and phases, features, use cases, acceptance criteria, a glossary, non-functional, technology, or compliance requirements, or when the user asks to turn notes or a long specification document into requirements files.
---

# Requirements Docs Writer

Requirements say what a product must do, for whom, and within which limits, so that a team can build and test it. They keep what is approved apart from what is only proposed.

## Normative requirements

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **NOT RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in RFC 2119 and RFC 8174 only when they appear in all capitals.

## Template

The template is in this skill's [template](template) folder. The agent **MUST** copy its `.md` and `.html` files rather than recreate them, and **MUST NOT** change the template itself. For a large set, it **MAY** use a script that reads the template files and fills them in.

```text
requirements/
├── requirements.md
├── glossary.md
├── technology.md
├── compliance.md
├── {part}.md
├── diagrams/
└── features/
    └── {feature}/
        ├── {feature}.md
        └── diagrams/
```

| File                              | Holds                                                                                                 | Diagram in the page's `diagrams/` |
| --------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------- |
| `requirements.md`                 | Entry point: vision, principles, scope, phases, stakeholders, actors, feature index, metrics          | `product-overview`                |
| `glossary.md`                     | The one meaning of each product term                                                                  |                                   |
| `technology.md`                   | Stack, security, performance, data migration and retention, user interface, backup                    |                                   |
| `compliance.md`                   | Notices, legal documents, regulations, and platform rules                                             |                                   |
| `{part}.md`                       | One product area, usually one actor's: journey, screens or content structure, use cases, shared rules | `{part}-journey`                  |
| `features/{feature}/{feature}.md` | One feature: flow, requirements, data, exceptions, acceptance criteria                                | `flow`                            |

`requirements.md`, `glossary.md`, `technology.md`, and `compliance.md` are **REQUIRED**, even when most of their content is still an open question. In `technology.md`, `Technology stack`, `Security`, `Performance and capacity`, `Retention`, and `Backup and recovery` always stay; if the sources say nothing about one of them, it holds a TODO and an open question.

## Choose the parts and features

- A **part** groups the features that serve one actor or one application, such as "Student app" or "Back office". If one part would hold everything, the product still gets one part page.
- A **feature** is something an actor can use and the team can deliver and accept on its own, such as "Decision tree". A screen, a field, or a button is not a feature.
- Every feature **MUST** belong to exactly one part, and appear in the `Features` table of `requirements.md`.
- A feature planned for a later phase **SHOULD** have only rows in `Phases` and `Features`, without a folder, until the sources describe its behavior. Its name is then plain text, not a link. When the sources give no phase, write `Later`, and add an open question.

## Where each fact goes

Each rule and number **MUST** be defined in one row that has an ID or a status. Flows, exceptions, acceptance criteria, and diagrams **MAY** restate it, but **MUST** agree with it; other pages link to the page that defines it.

- A rule for one feature goes on that feature's page. A rule for several features of a part goes in the part's `Shared rules`. A limit for the whole product goes in `technology.md` or `compliance.md`.
- A term that a reader could misread goes in the glossary. A feature needs an entry only if its name is not self-explanatory or has changed. An old name or synonym goes in its `Do not use` column.
- How the system is built inside, such as containers, components, and protocols, belongs in architecture docs, not here. Technology that the client fixed or the team selected belongs in `technology.md`.

## Files

- The agent **MUST** read the project's existing requirements, specifications, and ADRs before writing.
- Requirements **MUST** go in the project's existing requirements folder. If there is none, the agent **SHOULD** create `docs/requirements/`. If it is unclear which product or project they belong to, the agent **MUST** ask.
- Part and feature names **MUST** be in kebab-case in paths: the **Decision Tree** feature is `features/decision-tree/decision-tree.md`.
- If the existing requirements follow another structure, the agent **MUST** keep that structure, and **MUST NOT** migrate it to this template unless the user asks.

## Status

| Status   | Use when                                                                                   |
| -------- | ------------------------------------------------------------------------------------------ |
| Approved | The sources say that the person who decides has confirmed it, or state it as settled       |
| Proposed | Someone suggested or recommended it, or the agent inferred it, and nobody has confirmed it |
| Pending  | A decision or information is missing, or the sources contradict each other                 |

- A plain statement in the sources, without a hedge or a contradiction, counts as settled. Words such as "recommended", "proposed", "draft", "should probably", or "to confirm" mean that the item is not approved. The agent **MUST NOT** approve its own inferences.
- A hedge on a heading, a paragraph, or the start of a list applies to every item under it, unless another place in the sources settles that item.
- When the behavior is agreed and only a value, a text, or a name is missing, the item stays `Approved`, with a TODO for the detail. When the missing decision would change the behavior, the item is `Pending`.
- In a table or list without a `Status` column, write "(proposed)" or "(pending)" after an item that is not approved.
- Every `Pending` item, and every TODO that blocks building or testing, **MUST** have a row in `Open questions` on the same page. A question about a glossary term goes on the page that depends on the term. The owner is the person who can decide the answer. If the owner is unknown, write `TODO: owner`.
- When sources contradict each other and do not say which one wins, the agent **MUST** record both versions in the open question, and **MUST NOT** choose one.
- An answered question is removed, and its answer becomes a requirement.

## Content

- Requirements, numbers, names, dates, and reasons **MUST** come from the user or the project's files. The agent **MUST NOT** invent them, including plausible limits such as a response time.
- The agent **MAY** infer a requirement that the sources imply. It **MUST** mark it `Proposed` and list it in its reply.
- When information is missing, the agent **SHOULD** ask the user. If the user cannot answer or be reached, it **MUST** write `TODO: <what is missing>` in the place where the answer belongs.
- Each requirement **MUST** describe one behavior that someone can test. "The app is fast" is an open question about a limit, not a requirement.
- A requirement says what the product does, not how the code does it.
- Every `FR` requirement that is `Approved` for P1 **MUST** have at least one acceptance criterion that starts with its ID. `NFR` and `CR` rows state their own measurable limit or control.
- In a use case, drop "so that" when the sources give no reason.
- The first `Version` is `0.1` unless the sources give one. An optional line, such as `Prototype`, is removed when there is nothing to put in it.
- Discussion, comments, and next actions from the sources **MUST** become a status, an open question, or nothing. They **MUST NOT** be copied into the requirement text.
- Every `{...}` placeholder **MUST** be replaced. Braces that belong to the content, such as `/orders/{id}`, stay.
- The agent **MUST** keep the template's headings, their order, and its table columns, and **MUST NOT** add sections, except level-3 headings under `Requirements` or `Data`. Such a heading **MAY** group a long table, or hold a reference table with its own columns when the source compares items, such as prices per program, scoring rules, or analytics events. A reference table **MUST** have a `Status` column. A section with nothing to describe **MUST** be removed together with its links; one with missing information gets a TODO instead.
- In a `Data` table, whether a field is required comes from the sources. If they do not say, write `TODO`.
- If the sources rank themselves, such as "the latest decision wins over the prototype", list them in that order in the `Sources` line of `requirements.md`, and follow it.
- An actor, interface, feature, or term **MUST** have the same name in the prose, tables, diagrams, links, and file names.

## IDs

| Prefix                   | Item                              | Example               |
| ------------------------ | --------------------------------- | --------------------- |
| `UC-{PART}-NN`           | Use case                          | `UC-STUDENT-APP-01`   |
| `BR-{PART}-NN`           | Shared rule                       | `BR-STUDENT-APP-01`   |
| `FR-{FEATURE}-NN`        | Feature requirement               | `FR-DECISION-TREE-01` |
| `NFR-{SEC\|PERF\|UI}-NN` | Technology or quality requirement | `NFR-PERF-01`         |
| `CR-{NOT\|REG}-NN`       | Notice or regulation              | `CR-REG-01`           |

Tickets and tests refer to these IDs. The agent **MUST NOT** renumber an existing ID or reuse the ID of a removed requirement. A new requirement gets the next free number, wherever its row is. After a feature is renamed, new requirements on its page keep the old prefix.

## Split an existing specification

1. List every section of the source, and assign each one to a file with the table below.
2. Write the glossary and the feature list first, so that every page uses the same names.
3. Write the pages. Separate settled statements from recommendations and comments as described in [Status](#status).
4. Go through the source again, section by section, and confirm that each requirement, number, and open point is in a page. List in the reply what was left out and why.

| Section in a typical SRS                                          | File                              |
| ----------------------------------------------------------------- | --------------------------------- |
| Vision, principles, objective, scope, roadmap, definition of done | `requirements.md`                 |
| Stakeholders, actors, core metrics                                | `requirements.md`                 |
| Glossary                                                          | `glossary.md`                     |
| Features and use cases of one actor or application                | `{part}.md`                       |
| User journey, navigation, content hierarchy                       | `{part}.md`                       |
| One tool, screen group, program, report, or managed entity        | `features/{feature}/{feature}.md` |
| Field lists, scoring rules, step-by-step flows                    | The feature that owns them        |
| Analytics events                                                  | The feature that uses them        |
| Technology, security, performance, data, interface, backup        | `technology.md`                   |
| Disclaimers, legal documents, regulations                         | `compliance.md`                   |

The agent **MUST NOT** change or delete the source document.

## Diagrams

Every diagram **MUST** be created and rendered with the [docs-renderer](../docs-renderer/SKILL.md) skill. The agent **MUST** load that skill before it creates or changes a diagram, and follow its rules for writing HTML, rendering, and checking the result. It **MUST NOT** use another tool or format, such as inline Mermaid, ASCII art, PlantUML, or a browser screenshot.

Each diagram is an HTML file and a PNG rendered from it, with the same name, in the `diagrams/` folder beside its page. The agent **MUST** start from the template's HTML, so that all diagrams share one style.

- The product overview is **REQUIRED**. A part **SHOULD** have a journey diagram when its journey has three or more steps. A feature **SHOULD** have a flow diagram when its flow branches, waits, or involves two or more actors besides the product. Otherwise, remove the image and its link.
- A diagram **MUST** show the same names and steps as the text and tables on its page. If a step can be skipped, an arrow **MUST** show the path around it. Something available at every step, such as a cancel button, is a box without arrows, labeled "every step".
- An automated actor, such as an AI assistant, is an actor in the product overview and product behavior in a flow. An item that is not approved **MUST** have "proposed" or "pending" in its label.
- The three-box layout is a starting point. The agent **MUST** add, move, and remove boxes and arrows to match the content, and set the SVG's `width`, `height`, `viewBox`, and background to fit. The template's gaps fit labels of about 14 characters, so widen them for longer ones. Copy the downward arrow in `flow.html` for branches.
- Colors **MUST** follow this table, and the key **MUST** explain every color and line style that the diagram uses, and nothing else:

  | Diagram          | Dark blue `#124668` | Mint `#ddf4ef`    | Gray `#e9eff4` |
  | ---------------- | ------------------- | ----------------- | -------------- |
  | Product overview | Product interfaces  | External services | Actors         |
  | Journey          | Main steps          |                   | Optional steps |
  | Flow             | Product behavior    | Results           | User actions   |

- When a diagram no longer fits about 12 boxes, the agent **SHOULD** split it rather than shrink the text.

After every change to a diagram's HTML, the agent **MUST** render its PNG again, passing the SVG's own width and height. It **MUST NOT** leave a PNG copied from the template.

```bash
docs_renderer-macos html diagrams/product-overview.html -o diagrams/product-overview.png --width 1360 --height 560
```

Replace `docs_renderer-macos` with the full path to the binary for the current system, as listed in `docs-renderer`. If it cannot run, the agent **MUST** tell the user why and which PNGs are missing or out of date, and **MUST NOT** produce them another way.

## Editing existing requirements

1. Find every place that mentions the changed item: search the whole tree for its name, ID, and file name, including the HTML diagrams.
2. Update each of them: the feature page, its acceptance criteria, the part's use cases, the tables in `requirements.md`, the glossary, and the diagrams.
3. When a feature is renamed, rename its folder and files, and fix the links. Its existing IDs stay. When it is removed, delete its folder and rows, and add it to `Out of scope` if the user rejected it.
4. Render the changed diagrams.
5. Update `Date` in `requirements.md`. Change `Version` only when the user asks.

Edits **MUST** be limited to what the user requested and what this skill requires as a result. If the change contradicts another requirement, the agent **MUST** report it rather than fix it silently. The same applies to older pages that break this skill's rules in places the request does not touch.

The user's word that the approver confirmed a change is enough, and renames need no approval. If the user asks for any other change to an approved requirement and is not its approver, the agent **MUST** ask whether it is approved. If the user cannot be reached, keep the approved requirement and record the change as an open question.

## Before finishing

The agent **MUST** confirm that:

- no template placeholder or template PNG remains;
- every relative link and image resolves, including the links back to `requirements.md`;
- every ID is unique, and every ID mentioned in the text exists;
- every `Pending` item has an open question, and every approved P1 `FR` requirement has an acceptance criterion;
- each diagram matches its page, and each PNG matches its HTML;
- after a rename or removal, the old name is gone from the whole tree, except in the glossary's `Do not use` column and in IDs.

After creating requirements, the reply **MUST** list the open questions, with those that block P1 first, the inferences, the TODOs, and the template sections left out. When there are more than about 15 open questions, group them by topic, and give the number per owner. After an edit, it **MUST** list the changed pages and only the questions, inferences, and TODOs that the edit added or resolved.
