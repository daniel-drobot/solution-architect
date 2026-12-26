# {Container name} — Container

[{System name}](../../system-context.md) /
[Containers](../../system-context.md#containers)

{Container name} is a {kind of application or data store} built with
{technology}. It owns {responsibility} so that {outcome}.

## Boundary

**Owns** — {Operations, data or decisions that belong here.}

**Delegates** — {Work handled by another container and why.}

**Design choice** — {Constraint that explains this boundary or technology
and the trade-off it introduces.}

## Interfaces

| Caller   | Entry point         | Input     | Result or side effect |
| -------- | ------------------- | --------- | --------------------- |
| {Caller} | {Endpoint or event} | {Request} | {Observable outcome}  |

## Components

![Components inside {Container name}](diagrams/components.png)

[Open the component diagram](diagrams/components.html)

| Component                | Responsibility    | Implementation         |
| ------------------------ | ----------------- | ---------------------- |
| [{Component name}][part] | {Capability}      | {Technology or module} |
| {Collaborator}           | {Supporting role} | {Technology or module} |

[part]: components/{component}/{component}.md

| From             | Action              | To               | Mechanism       |
| ---------------- | ------------------- | ---------------- | --------------- |
| {Caller}         | {Requests data}     | {Component name} | {Protocol}      |
| {Component name} | {Invokes operation} | {Collaborator}   | {Call or event} |
