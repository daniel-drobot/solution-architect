---
name: adr-docs-writer
description: Use when creating, editing, accepting, rejecting, or superseding an Architecture Decision Record (ADR) Markdown file, or when the user asks to record, document, or change an architecture or technology decision.
---

# ADR Docs Writer

An ADR records one architecture decision and the reasons for it, so that a later reader can judge whether it still holds.

## Normative requirements

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **NOT RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in RFC 2119 and RFC 8174 only when they appear in all capitals. The agent **MUST** treat them as normative requirements: **MUST**, **REQUIRED**, and **SHALL** are absolute requirements; **MUST NOT** and **SHALL NOT** are absolute prohibitions; **SHOULD** and **RECOMMENDED** permit deviation only when a stronger requirement makes compliance impossible or demonstrably worse; **SHOULD NOT** and **NOT RECOMMENDED** permit the behavior only when a stronger requirement justifies it; and **MAY** and **OPTIONAL** indicate permission.

## Template

Every ADR **MUST** use this structure, with the headings in this order:

```markdown
# ADR-0001: <Decision title>

- Date: YYYY-MM-DD
- Status: Proposed | Accepted | Rejected | Superseded
- Supersedes: <optional link>

## Context

What problem are we solving?
What constraints, requirements, and assumptions influence the decision?

## Decision

What have we decided to do, and why?

## Alternatives considered

- **Option A** — Why we didn't choose it.
- **Option B** — Why we didn't choose it.

## Consequences

- (+) What becomes easier or better?
- (-) What becomes harder or worse?
- (!) What risks or limitations are we accepting?

## Revisit when

Under what conditions should we reconsider this decision?
```

- The agent **MUST** replace every `<...>` placeholder and guiding question with content or a `TODO:` entry (see Content).
- The agent **MUST NOT** add, remove, rename, or reorder sections.
- If the ADR replaces, or proposes to replace, an earlier one, `Supersedes` **MUST** be a relative link to it, such as `[ADR-0002](0002-use-rabbitmq.md)`. Otherwise the line **MUST** be omitted.

## Files

- The agent **MUST** read the project's existing ADRs before writing.
- A new ADR **MUST** go in the project's existing ADR folder. If there is none, the agent **SHOULD** create `docs/adr/` in that project. If it is unclear which project the ADR belongs to, the agent **MUST** ask.
- The file name **MUST** be `NNNN-<title-in-kebab-case>.md`, unless the existing ADRs follow another pattern.
- The number **MUST** be the highest existing number plus one, or `0001` for the first ADR. Numbers **MUST NOT** be reused or changed.

## Content

- An ADR **MUST** record exactly one decision. Independent decisions **MUST** get separate ADRs.
- The title **SHOULD** name the choice, such as "Use PostgreSQL for order storage".
- `Date` **MUST** be the date the ADR was proposed while it is `Proposed`, and the date of the decision once it is `Accepted` or `Rejected`. If the user gives no date, the agent **MUST** use today's. Superseding an ADR **MUST NOT** change its date.
- Facts, figures, alternatives, and reasons **MUST** come from the user or the project's files. The agent **MUST NOT** invent them.
- The agent **MAY** infer consequences and revisit conditions from the decision, and **MUST** tell the user which ones it inferred.
- `Consequences` **SHOULD** have at least one entry of each kind: `(+)`, `(-)`, and `(!)`.
- `Revisit when` **SHOULD** give conditions someone can observe, such as a threshold or an event.
- When a section cannot be completed from the available information, the agent **SHOULD** ask the user. If the user cannot answer or be reached, it **MUST** write `TODO: <what is missing>` in that place and list every TODO in its reply.

## Status

| Status     | Use when                                                              |
| ---------- | --------------------------------------------------------------------- |
| Proposed   | The decision is still open, or it is unclear whether it has been made |
| Accepted   | The user says the decision has been made or approved                  |
| Rejected   | The user says the proposal was turned down                            |
| Superseded | An accepted ADR has replaced this one                                 |

The agent **MUST NOT** set `Accepted` or `Rejected` on its own judgment.

## Editing an existing ADR

- A `Proposed` ADR **MAY** be edited freely.
- In an ADR with any other status, the agent **MUST NOT** change the recorded decision or its reasons. It **MAY** update the status, fix broken links, replace a `TODO:` with information from the user, and correct what the user says was recorded wrongly, in any section.
- To change an accepted decision, or propose changing it, the agent **MUST** create a new ADR that supersedes the old one, even when the user asks to "update" the old ADR, and **MUST** explain this in its reply.
- The old ADR's status **MUST** become `Superseded` once the new ADR is `Accepted`, and **MUST NOT** change before then. Its other content **MUST** stay as it is.
- Edits **MUST** be limited to what the user requested and what this skill requires as a result, such as marking the old ADR `Superseded`.

## Before finishing

The agent **MUST** re-read each changed file and confirm that it follows the template, that its number is unique, that its links resolve, and that no `<...>` placeholder or guiding question remains.
