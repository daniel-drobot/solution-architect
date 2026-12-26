# {System name} — CI/CD

[Infrastructure](infrastructure.md)

{CI/CD tool} builds, checks, and deploys every change to {System name}. The team process around it is in [SDLC](sdlc.md).

## Flow

![Path of a code change to the end users](diagrams/cicd.png)

[Open the CI/CD diagram](diagrams/cicd.html)

1. {Engineer} {pushes a branch and opens a pull request}.
2. {Pipeline} {builds the change and runs the checks}.
3. {Reviewer} {approves and merges into the main branch}.
4. {Pipeline} {deploys the build to the test environment}.
5. {Role} {approves the release}.
6. {Pipeline} {deploys the same build to production}.
7. {End users} {receive the change}.

## Repositories and branches

| Repository      | Contains | Branch | Purpose         | Protection           |
| --------------- | -------- | ------ | --------------- | -------------------- |
| [{Name}]({URL}) | {Parts}  | {main} | {What it holds} | {Reviews and checks} |

## Pipelines

| Pipeline | Defined in  | Starts when | Result                   |
| -------- | ----------- | ----------- | ------------------------ |
| {Name}   | {File path} | {Trigger}   | {Artifact or deployment} |

## Checks

| Check                 | Tool   | Pipeline | If it fails                 |
| --------------------- | ------ | -------- | --------------------------- |
| {Lint, test, or scan} | {Tool} | {Name}   | {Blocks the merge or warns} |

## Deployments

| Environment  | What is deployed       | Starts when | Approved by | Method                       | Checked by           |
| ------------ | ---------------------- | ----------- | ----------- | ---------------------------- | -------------------- |
| {Test}       | {Artifact and version} | {Trigger}   | —           | {Replace, rolling, or slots} | {Smoke test or role} |
| {Production} | {Artifact and version} | {Trigger}   | {Role}      | {Replace, rolling, or slots} | {Smoke test or role} |

**Database changes** — {When migrations run, and how they stay compatible with the running version.}

**Release to end users** — {When users get the change: at once, through a feature flag, or after an app store review.}

## Configuration and secrets

| Setting or secret | Stored in | Read by                | Changed by |
| ----------------- | --------- | ---------------------- | ---------- |
| {Name, no value}  | {Service} | {Pipeline or resource} | {Role}     |

## Rollback

| Situation                 | Who decides | Steps               | Time needed |
| ------------------------- | ----------- | ------------------- | ----------- |
| {Release fails its check} | {Role}      | {Action or runbook} | {Duration}  |

## Open questions

| Question   | Owner  | Affects                      |
| ---------- | ------ | ---------------------------- |
| {Question} | {Role} | {Resource, role, or process} |
