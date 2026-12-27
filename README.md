<div align="center">

# Solution Architect

**Agent skills that turn project knowledge into requirements, architecture, and infrastructure documentation with rendered diagrams, and into UI designs and prototypes.**

[![Version](https://img.shields.io/badge/version-0.1.0-2563eb)](Cargo.toml)
[![Rust](https://img.shields.io/badge/rust-1.100%2B-b7410e?logo=rust&logoColor=white)](rust-toolchain.toml)
[![Platforms](https://img.shields.io/badge/platforms-macOS%20%7C%20Linux%20%7C%20Windows-475569)](#requirements)
[![Unsafe code: forbidden](https://img.shields.io/badge/unsafe-forbidden-15803d)](Cargo.toml)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-fe5196?logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org/en/v1.0.0/)

</div>

## Skills

| Skill                                                                      | What it produces                                                                     | Status    |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------- |
| [`requirements-docs-writer`](skills/requirements-docs-writer/SKILL.md)     | Requirements: scope, features, acceptance criteria, glossary, technology, compliance | Available |
| [`architecture-docs-writer`](skills/architecture-docs-writer/SKILL.md)     | C4 model documentation: system context, containers, components, and code             | Available |
| [`adr-docs-writer`](skills/adr-docs-writer/SKILL.md)                       | Architecture Decision Records                                                        | Available |
| [`infrastructure-docs-writer`](skills/infrastructure-docs-writer/SKILL.md) | Cloud resources, roles and access, CI/CD, observability, and SDLC                    | Available |
| [`docs-renderer`](skills/docs-renderer/SKILL.md)                           | Diagrams, slide decks, charts, and printable documents                               | Available |
| [`uiux-studio`](skills/uiux-studio/SKILL.md)                               | Design system, UI kit, screens, and clickable prototypes on a Figma-like canvas      | Available |
| `system-designer`                                                          | To be defined                                                                        | Planned   |
| `milestones-writer`                                                        | To be defined                                                                        | Planned   |

### Requirements

For diagrams, with `docs-renderer`:

- Chrome, Chromium, Edge, or a Playwright Chromium. The tool detects an installed browser; to choose one, use `--browser` or set `DOCS_RENDERER_BROWSER`.
- One of the prebuilt binaries in [`skills/docs-renderer/bin`](skills/docs-renderer/bin):

| Platform                     | Binary                       |
| ---------------------------- | ---------------------------- |
| macOS, Apple silicon + Intel | `docs_renderer-macos`        |
| Linux, x86-64                | `docs_renderer-linux-x86_64` |
| Linux, ARM64                 | `docs_renderer-linux-arm64`  |
| Windows, x86-64              | `docs_renderer-windows.exe`  |

For designs, with `uiux-studio`: [Node.js](https://nodejs.org) 22.18 or newer.

## Development

### Project structure

```text
.
├── projects/
│   ├── docs_renderer/   Rendering CLI
│   └── xtask/           Workspace automation
├── skills/              Agent skills, templates, and prebuilt binaries
├── AGENTS.md            Rules for AI agents working in this repository
└── Cargo.toml           Workspace manifest
```

### Build and check

Install Rust with [rustup](https://rustup.rs). It picks up the pinned toolchain from [`rust-toolchain.toml`](rust-toolchain.toml).

| Task                 | Command                                           |
| -------------------- | ------------------------------------------------- |
| Run from source      | `cargo run -p docs_renderer -- html diagram.html` |
| Format               | `cargo fmt --all`                                 |
| Lint                 | `cargo clippy --workspace --all-targets`          |
| Type-check           | `cargo check --workspace`                         |
| Rebuild all binaries | `cargo xtask build:docs_renderer:skill`           |

Rebuilding the binaries requires macOS, [Zig](https://ziglang.org), and [`cargo-zigbuild`](https://github.com/rust-cross/cargo-zigbuild):

```bash
brew install zig
```

```bash
cargo install --locked cargo-zigbuild
```

## Contributing

1. Read [`AGENTS.md`](AGENTS.md) for the repository's conventions.
2. Format, lint, and type-check your change with the commands above.
3. If you changed `docs_renderer`, rebuild the binaries so that the skill ships the same version.
4. Write commit messages as [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), such as `feat(skills): add a skill`.

Report bugs and propose changes in [GitHub Issues](https://github.com/daniel-drobot/solution-architect/issues).

## Licence

Solution Architect has a custom licence. It is free for open source projects. Commercial projects need the author's written permission. See [`LICENCE.md`](LICENCE.md) for the full terms.
