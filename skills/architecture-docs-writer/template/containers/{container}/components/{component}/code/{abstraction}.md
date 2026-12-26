# {Abstraction name} — Code

[{System name}](../../../../../system-context.md) /
[{Container name}](../../../{container-name}.md) /
[{Component name}](../{component}.md#code)

`{Abstraction name}` is a {kind} that implements {rule or behavior}.
It exists because {constraint that makes the design worth explaining}.

**Source** — `{repository-relative path}` · `{symbol or schema name}`

## Contract

**Requires** — {Conditions the caller must satisfy.}

**Guarantees** — {Result, state change and invariant after success.}

**On failure** — {Error the caller sees and what remains unchanged.}

## Collaborators

| From                 | Relationship          | To                 |
| -------------------- | --------------------- | ------------------ |
| `{Abstraction name}` | {Calls or implements} | `{Related symbol}` |

## Worked example

Given {concrete input and initial state}, calling `{operation}` produces
{observable result} because {rule}. At {boundary condition}, the result
changes to {different outcome}.
