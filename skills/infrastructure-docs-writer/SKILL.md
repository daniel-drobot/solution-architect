---
name: infrastructure-docs-writer
description: Use when creating, editing, extending, or reviewing infrastructure and delivery documentation, such as cloud resources and environments, team roles, groups, and access (Azure Entra ID, AWS Cognito, IAM), CI/CD pipelines and deployments, observability (metrics, logs, dashboards, alerts), or the team's SDLC, or when the user asks to document how a system is hosted, deployed, monitored, or operated.
---

# Infrastructure Docs Writer

Infrastructure documentation says where a system runs, who may access it, how a change reaches the end users, how the team sees that it works, and how the team organizes that work. A new team member should be able to find any resource, dashboard, or responsible role from it.

## Normative requirements

The key words **MUST**, **MUST NOT**, **REQUIRED**, **SHALL**, **SHALL NOT**, **SHOULD**, **SHOULD NOT**, **RECOMMENDED**, **NOT RECOMMENDED**, **MAY**, and **OPTIONAL** are to be interpreted as described in RFC 2119 and RFC 8174 only when they appear in all capitals.

## Template

The template is in this skill's [template](template) folder. The agent **MUST** copy its `.md` and `.html` files rather than recreate them, and **MUST NOT** change the template itself.

```text
infrastructure/
├── infrastructure.md
├── roles.md
├── cicd.md
├── observability.md
├── sdlc.md
└── diagrams/
```

| File                | Holds                                                                                                      | Diagram in `diagrams/` |
| ------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------- |
| `infrastructure.md` | Entry point: the overall diagram with all resources and roles, environments, connections, code, and backup | `infrastructure`       |
| `roles.md`          | Team roles, their groups in the identity provider, access, service identities, and access changes          | `roles`                |
| `cicd.md`           | The path of a code change from a branch to the end users: branches, pipelines, checks, deployments         | `cicd`                 |
| `observability.md`  | What is collected and with which tools, and where to find dashboards, logs, performance, and alerts        | `observability`        |
| `sdlc.md`           | How the team works: stages, work items, meetings, reviews, and releases                                    | `sdlc`                 |

All five pages and their diagrams are **REQUIRED** in a new set, even when much of a page is still an open question. If the sources describe nothing that a diagram could show, leave out that diagram and its links, and say so in the reply. When the user asks for only one page, write that page, and link only to pages that exist.

## Where each fact goes

Each fact **MUST** be defined on one page. Other pages use its name and link to it. The same holds for an open question that concerns several pages: it has one row, on the page that owns the subject.

- **Resources and environments** are defined in `infrastructure.md`. The other pages use the same names.
- **Who may do what** is defined in `roles.md`. A page that names an approver or a responsible person uses a role from its `Roles` table, not a person's name.
- **What a machine does** to a change, such as building, checking, and deploying, goes in `cicd.md`. **What people do**, such as planning, reviewing, testing, and deciding on a release, goes in `sdlc.md`. An approval that a pipeline waits for appears in both: `cicd.md` says where the pipeline stops, and `sdlc.md` says what the approver checks.
- **Monitoring tools** are resources in `infrastructure.md`. What they collect and how to use them goes in `observability.md`. Alert rules, dashboards, and notification groups go only there.
- **Team tools** that do not run, deploy, or watch the system, such as a tracker or a chat, go only in `Tools` of `sdlc.md`. Source control and CI/CD tools are resources.
- How the software is divided inside, such as components and code, belongs in architecture docs. Limits that the product must meet belong in requirements; `observability.md` links to them and shows where they are measured.

## Roles and groups

- A **role** is a responsibility in the team, such as owner, stakeholder, manager, engineer, or QA. A **group** is an object in an identity provider, such as a Microsoft Entra ID group, an Amazon Cognito user pool group, or a GitHub team. A role can exist without a group, and one group can hold several roles.
- Every team role that the sources name **MUST** have a row in `Roles`, even if it has no technical access. The roles in the template are examples, not a list to complete.
- Permissions **MUST** be assigned to groups in the `Access` table. If the sources show access given directly to a person, record it as it is, with "(direct)" after the role, and mention it in the reply. If the role is known and the group is not, write the role and `TODO: group`.
- Groups of product users, such as customers in a Cognito user pool, go in `Application user groups`, and never in `Groups`. Remove that section when the sources name no such group.
- Identities used by software, such as managed identities, service principals, and IAM roles for workloads, go in `Service identities`.

## Files

- The agent **MUST** read the project's infrastructure code, pipeline definitions, existing documentation, and ADRs before writing.
- Documentation **MUST** go in the project's existing infrastructure folder. If there is none, the agent **SHOULD** create `docs/infrastructure/`. If it is unclear which system the docs belong to, the agent **MUST** ask.
- If the existing docs follow another structure, the agent **MUST** keep that structure, and **MUST NOT** migrate it to this template unless the user asks.

| Look for                                                                               | To fill                                   |
| -------------------------------------------------------------------------------------- | ----------------------------------------- |
| Terraform, Bicep, ARM, CloudFormation, CDK, Pulumi, Helm, Kubernetes, and Docker files | `infrastructure.md`, `Service identities` |
| Role assignments, IAM policies, `CODEOWNERS`, group definitions                        | `roles.md`                                |
| `.github/workflows`, `azure-pipelines.yml`, `.gitlab-ci.yml`, `Jenkinsfile`            | `cicd.md`                                 |
| Telemetry libraries and settings, alert rules, dashboard definitions                   | `observability.md`                        |
| `CONTRIBUTING.md`, pull request templates, tracker settings, team notes                | `sdlc.md`                                 |

The agent **MUST NOT** query a live cloud account, tracker, or monitoring tool unless the user asks for it, and then **MUST** use only commands that read. It **MUST NOT** change a resource, a permission, or a pipeline while documenting it.

## Content

- Resources, roles, tools, limits, addresses, and reasons **MUST** come from the user or the project's files. The agent **MUST NOT** invent them, including usual practice such as a daily standup, a staging environment, or a 30-day retention.
- The agent **MAY** infer a fact that the sources imply. It **MUST** list every inference in its reply, with similar ones grouped in one line.
- When information is missing, the agent **SHOULD** ask the user. If the user cannot answer or be reached, it **MUST** write `TODO: <what is missing>` in the place where the answer belongs.
- A TODO that stops someone from deploying, getting access, or handling an incident **MUST** have a row in `Open questions` on the same page. If the owner is unknown, write `TODO: owner`.
- Code and configuration show what exists; documents and people often describe what is intended. When they disagree, write what the code or configuration shows, and record the difference as an open question. When two documents disagree and no code settles it, record both versions, and **MUST NOT** choose one.
- `Status` is `Live`, `Planned`, or `Retiring`. An item is `Live` when infrastructure code or configuration on the main branch defines it, or the sources say that it exists. In a table or list without a `Status` column, and in diagrams, write "(planned)" or "(retiring)" after the name.
- When code or a pipeline looks incomplete or broken, such as a deployment without a sign-in step, describe what it defines, and record the problem as an open question. The agent **MUST NOT** fix it.
- A link to a dashboard, log view, or runbook **MUST** come from the sources. If there is only a name, write the name and `TODO: link`.
- Every `{...}` placeholder **MUST** be replaced. Braces that belong to the content, such as `/orders/{id}`, stay.
- The agent **MUST** keep the template's headings, their order, and its table columns, and **MUST NOT** add sections. The rows and numbered steps are examples, and follow the sources. A section **MUST** be removed together with its links only when the sources show that the system has no such thing, or when this skill says so. Otherwise it stays, with a TODO.
- A resource, environment, role, group, or tool **MUST** have the same name in the prose, tables, diagrams, and links.

### Sensitive information

- The docs **MUST NOT** contain a password, key, token, connection string, or certificate, even if the sources do. Write the secret's name and where it is stored. If the agent finds a secret in the project's files, it **MUST** tell the user where, without repeating the value, and write that place in `Stored in` of `Configuration and secrets`.
- Subscription, account, and tenant IDs, private IP addresses, and personal contact details **SHOULD** be left out unless the user asks for them. Link to the place that holds them.

## Resources

- Every resource that the team creates, configures, or pays for **MUST** have a row in `Resources` and a place in the overall diagram, including DNS, networks, identity, secrets, monitoring, registries, and external services such as an email provider.
- An account, a resource group, or a network that only holds other resources is a group in the diagram and has no row, unless the team configures it, as it does with a network's rules. `Access` **MAY** name it. A titled group counts as the place of a resource that hosts others, such as a cluster or an App Service plan.
- `Resource` is the name that the team uses, and `Name in the cloud` the real one. Write the part that differs per environment as `<env>`, such as `app-orders-<env>`. Sizes that differ go in the `Environments` table.
- Parts that the platform creates by itself, such as a network interface or a default security group, are left out.
- Resources that are identical and do the same job **MAY** share one row and one icon, with the number in the name, such as "Worker VMs (3)".
- When environments have the same resources, draw one environment, name the environments it stands for in the group title, and describe the differences in the `Environments` table. Otherwise, draw each one.

## Diagrams

Every diagram **MUST** be created and rendered with the [docs-renderer](../docs-renderer/SKILL.md) skill. The agent **MUST** load that skill before it creates or changes a diagram, and follow its rules for writing HTML, rendering, and checking the result. It **MUST NOT** use another tool or format, such as inline Mermaid, ASCII art, PlantUML, or a browser screenshot.

Each diagram is an HTML file and a PNG rendered from it, with the same name, in `diagrams/`. The agent **MUST** start from the template's HTML, so that all sets share one style. The boxes in it are a starting point: add, move, and remove boxes and arrows to match the content, and set the canvas size to fit. A diagram **MUST** show the same names and relationships as its page. If a box needs a fact that is missing, write a short TODO in it, such as `TODO: role`.

### Overall diagram

`diagrams/infrastructure.html` **MUST** show every row of `Resources`, every role of the `Roles` table in `roles.md`, and the end users.

- Replace the neutral icons with the vendor icon of each service. The agent **MUST** take icon names from the icon reference of `docs-renderer`. If it has none, search as that reference describes, and use a neutral icon rather than the icon of another product. Roles keep the user icon.
- Draw accounts, resource groups, networks, and environments as groups, nested as they are in reality, and only those that the sources name.
- A solid arrow is traffic, data, or a deployment, and matches a row of `Connections` or a pipeline in `cicd.md`. A dashed arrow is team access. Roles with the same access **MAY** share one arrow. A role without access has no arrow. An arrow to or from a planned resource has "(planned)" in its label.
- Set `.canvas`, and the renderer's `--width` and `--height`, to the same size. In the script, `edges` holds the arrows, `at` the position of a label, and `junctions` the dots where one line splits. An arrow can start or end at a group, with the group's `id` and a side.
- Give each kind of group its own `--c` color, and an entry in the key with the same color. Give a node a larger `--w` when its text would wrap.
- This diagram stays complete, however large it is. When it is hard to read, make the canvas larger, keep only its main arrows, and add a detail diagram for each area, `diagrams/infrastructure-{area}.html`, below it in `Overview`.

### Other diagrams

- `roles` shows how roles get access through groups; `cicd` the path from a branch to the end users, with approvals and the environments; `observability` the way from the sources through the tools to the people alerted; `sdlc` the stages in order.
- When the sources say that a step sends work back, such as a failed test, draw a dashed arrow back. `sdlc.html` has one to copy. The template's CI/CD steps are only one possible order, so follow the pipeline's own triggers and stages.
- Colors **MUST** follow this table, and the key **MUST** explain every color and line style that the diagram uses, and nothing else:

  | Diagram         | Dark blue `#124668` | Mint `#ddf4ef`             | Gray `#e9eff4`         |
  | --------------- | ------------------- | -------------------------- | ---------------------- |
  | `roles`         | Resources and tools | Groups                     | Roles                  |
  | `cicd`          | Automated steps     | Environments and end users | Actions by people      |
  | `observability` | Tools               | Sources                    | Roles                  |
  | `sdlc`          | Stages              | Results                    | Requests and decisions |

- Widen the gaps for labels longer than about 14 characters, and all boxes in the diagram for names longer than about 20.
- When a diagram no longer fits about 12 boxes, the agent **SHOULD** split it rather than shrink the text.

### Render the PNG

After every change to a diagram's HTML, the agent **MUST** render its PNG again, passing the canvas or SVG's own width and height. It **MUST NOT** leave a PNG copied from the template.

```bash
docs_renderer-macos html diagrams/infrastructure.html -o diagrams/infrastructure.png --width 1180 --height 700
```

Replace `docs_renderer-macos` with the full path to the binary for the current system, as listed in `docs-renderer`. If it cannot run, the agent **MUST** tell the user why and which PNGs are missing or out of date, and **MUST NOT** produce them another way.

## Editing existing docs

1. Find every place that mentions the changed item: search the whole folder for its name, including the HTML diagrams.
2. Update each of them. A new resource appears in `Resources`, `Connections`, the overall diagram, and, if it applies, in `Access`, `Deployments`, and the telemetry table. A new role appears in `Roles` and the overall diagram.
3. When an item is removed, delete its rows, boxes, and arrows. If it still runs, mark it `Retiring` instead.
4. Render the changed diagrams.
5. Update `Updated` in `infrastructure.md`.

Edits **MUST** be limited to what the user requested and what this skill requires as a result. If the docs and the code disagree on something else, the agent **MUST** report it rather than fix it silently. If the change is a decision between alternatives, the agent **SHOULD** offer to record it as an ADR.

## Before finishing

The agent **MUST** confirm that:

- no template placeholder or template PNG remains;
- every relative link and image resolves, including the links back to `infrastructure.md`;
- every resource and role in the tables is in the overall diagram, and the other way around;
- every role, group, environment, and resource named on a page is defined on the page that owns it;
- no secret is in the pages or the diagrams;
- each PNG matches its HTML;
- after a rename or removal, the old name is gone from the whole folder.

The reply **MUST** list the open questions, with those that block a deployment, access, or incident response first, then the other TODOs grouped by page, the inferences, the differences between code and documents, and the template sections left out. After an edit, it **MUST** list the changed pages and only what the edit added or resolved.
