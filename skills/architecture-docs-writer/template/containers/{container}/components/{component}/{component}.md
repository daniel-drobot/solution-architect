# {Component name} — Component

[{System name}](../../../../system-context.md) /
[{Container name}](../../{container-name}.md#components)

{Component name} handles {responsibility} inside {Container name}.
It exposes {interface} and keeps {implementation detail} private.

## Contract

| Operation   | Caller   | Input  | Outcome            | Failure |
| ----------- | -------- | ------ | ------------------ | ------- |
| {Operation} | {Caller} | {Data} | {Result or effect} | {Error} |

## Key behavior

When {trigger}, the component checks {rule} before {action}.
If {exceptional condition}, it {recovery or rejection behavior}.

**Invariant** — {What must remain true even when the operation fails?}

| Dependency     | What this component needs | If unavailable            |
| -------------- | ------------------------- | ------------------------- |
| {Collaborator} | {Capability or data}      | {Effect on the operation} |

## Code

![Implementation of {Component name}](diagrams/code.png)

[Open the code diagram](diagrams/code.html)

| Abstraction                  | Kind      | Role in the implementation |
| ---------------------------- | --------- | -------------------------- |
| {Entry point}                | Function  | {Input it accepts}         |
| [{Abstraction name}][symbol] | Class     | {Rule or behavior}         |
| {Collaborator}               | Interface | {Contract it defines}      |

[symbol]: code/{abstraction}.md
