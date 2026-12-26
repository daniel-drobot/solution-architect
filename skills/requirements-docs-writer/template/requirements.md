# {Product name} — Software requirements

- Version: {X.Y}
- Date: {YYYY-MM-DD}
- Approved by: {Name or role that approves the requirements}
- Sources: {Documents and decisions, with the one that wins first}

{Product name} helps {main user} achieve {outcome} by {core capability}.

## Contents

| Page                        | What it answers                                      |
| --------------------------- | ---------------------------------------------------- |
| [{Part name}][part]         | What does {actor} need to do in {interface}?         |
| [Glossary](glossary.md)     | What does each product term mean?                    |
| [Technology](technology.md) | Which technology and quality limits apply?           |
| [Compliance](compliance.md) | Which notices, documents and regulations are needed? |

[part]: {part}.md

## Vision

**Problem** — {What the users struggle with today.}

**Product** — {What the product is, and what it is not.}

**Objective** — {What this project must deliver.}

## Design principles

| Principle   | Rule that enforces it             |
| ----------- | --------------------------------- |
| {Principle} | {Behavior someone can check for.} |

## Scope

**In scope**

- {Application, integration or migration} — {what is included}

**Out of scope**

- {Excluded capability} — {never, or the phase that may reconsider it}

## Phases

| Phase         | Timeline              | Key deliverables |
| ------------- | --------------------- | ---------------- |
| P1 — {Launch} | {Dates or dependency} | {Deliverables}   |
| P2 — {Name}   | {Dates or dependency} | {Deliverables}   |

### P1 definition of done

1. {Actor} can {complete a goal from start to finish}.

## Stakeholders

| Name   | Role   | Responsibility            |
| ------ | ------ | ------------------------- |
| {Name} | {Role} | {Decisions or work owned} |

## Actors

![Actors and interfaces of {Product name}](diagrams/product-overview.png)

[Open the product overview diagram](diagrams/product-overview.html)

| Actor   | Goal                | Interface   | Phase |
| ------- | ------------------- | ----------- | ----- |
| {Actor} | {Outcome they want} | {Interface} | P1    |

## Features

| Feature                | Part                | Actor   | Phase |
| ---------------------- | ------------------- | ------- | ----- |
| [{Feature name}][feat] | [{Part name}][part] | {Actor} | P1    |

[feat]: features/{feature}/{feature}.md

## Success metrics

| Metric   | Definition                                    | Target   | Status   |
| -------- | --------------------------------------------- | -------- | -------- |
| {Metric} | {What is counted, against what, in what time} | {Target} | Proposed |

## Open questions

| Question   | Owner  | Blocks                |
| ---------- | ------ | --------------------- |
| {Question} | {Name} | {Requirement or page} |
