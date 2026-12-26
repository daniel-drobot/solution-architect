## Harness

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **NOT RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in RFC 2119 and RFC 8174 when, and only when, they appear in all capitals.

The AI agent **MUST** treat these keywords as normative requirements rather than stylistic guidance. Specifically:

- **MUST / REQUIRED / SHALL**: An absolute requirement. The agent is not permitted to violate it.
- **MUST NOT / SHALL NOT**: An absolute prohibition. The agent is not permitted to perform the specified action.
- **SHOULD / RECOMMENDED**: The agent is expected to follow the requirement in all normal circumstances. It may deviate only when a stronger or higher-priority requirement makes compliance impossible or would produce a demonstrably worse outcome.
- **SHOULD NOT / NOT RECOMMENDED**: The agent should avoid the specified behavior except when a stronger or higher-priority requirement justifies doing so.
- **MAY / OPTIONAL**: The behavior is permitted but not required. The agent may choose whether to perform it based on context and other applicable requirements.

When multiple normative requirements apply simultaneously, the agent **MUST** satisfy all compatible requirements. If requirements conflict, the agent **MUST** prioritize the higher-priority requirement according to the governing instruction hierarchy and **MUST NOT** violate an absolute requirement (**MUST**, **MUST NOT**, **SHALL**, **SHALL NOT**) to satisfy a recommendation (**SHOULD**, **SHOULD NOT**).

## Diagnostics and validation

- The agent **MUST NOT** write unit, end-to-end, or integration tests unless the user explicitly requests them.
- After all changes, the agent **MUST** run lint and fix any errors.
- After all changes, the agent **MUST** run Prettier and fix any errors.
- After all changes, the agent **MUST** run TypeScript compilation and fix any type errors.

## Documentation and comments

- The agent **MUST NOT** write code comments unless the user explicitly requests them.
- Code comments **MUST NOT** merely repeat what the code does.
- UI components **MUST NOT** contain code comments.
- Code comments **MUST NOT** contain code examples.
- When requested, code comments **MUST** explain why a module or abstraction exists rather than what it does.

## GIT Intructions

- The agent **MUST NOT** commit superpowers or speckit specifications and plans.
- The agent **MUST NOT** commit anything unless the user explicitly requests it.
- The agent **MUST NOT** create a branch unless the user explicitly requests it.

## GIT Conventional Commits Specification

- Commit messages **MUST** follow this structure: `<type>[optional scope]: <description>`
- Commit messages **MAY** contain a ticket id
- The commit message **MUST** be concise and limited to 1–2 sentences.
- `feat` **MUST** be used when a commit introduces a new feature.
- `fix` **MUST** be used when a commit fixes a bug.
- A scope may be added in parentheses after the type, for example: `feat(parser): add array support`.
- The description **MUST** immediately follow the type or scope and colon.
- Breaking changes **MUST** be indicated with `BREAKING CHANGE:` in the footer.
- A breaking change may be included in a commit of any type.
- `fix` corresponds to a Semantic Versioning PATCH release.
- `feat` corresponds to a Semantic Versioning MINOR release.
- `BREAKING CHANGE` corresponds to a Semantic Versioning MAJOR release.
- Types other than `feat` and `fix` are allowed, such as `docs`, `style`, `refactor`, `perf`, `test`, and `chore`.
- Commit types are case-sensitive and **SHOULD** be lowercase.
- `BREAKING CHANGE` **MUST** be uppercase.
- The commit message **MUST** NOT contain Co-Authored-By line.

<!-- rtk-instructions v2 -->

## RTK (Rust Token Killer) - Token-Optimized Commands

### Golden Rule

**Always prefix commands with `rtk`**. If RTK has a dedicated filter, it uses it. If not, it passes through unchanged. This means RTK is always safe to use.

**Important**: Even in command chains with `&&`, use `rtk`:

```bash
# ❌ Wrong
git add . && git commit -m "msg" && git push

# ✅ Correct
rtk git add . && rtk git commit -m "msg" && rtk git push
```

<!-- /rtk-instructions -->
