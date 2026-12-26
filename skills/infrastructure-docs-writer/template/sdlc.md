# {System name} — Software development life cycle

[Infrastructure](infrastructure.md)

The team works in {method and cycle length}. Work is tracked in [{tracker}]({URL}).

## Flow

![Path of a work item from request to release](diagrams/sdlc.png)

[Open the SDLC diagram](diagrams/sdlc.html)

## Stages

| Stage     | Responsible | Starts with       | What happens         | Done when              |
| --------- | ----------- | ----------------- | -------------------- | ---------------------- |
| {Plan}    | {Role}      | {Request}         | {Work in this stage} | {Condition to move on} |
| {Develop} | {Role}      | {Ready work item} | {Work in this stage} | {Condition to move on} |
| {Review}  | {Role}      | {Pull request}    | {Work in this stage} | {Condition to move on} |
| {Test}    | {Role}      | {Deployed change} | {Work in this stage} | {Condition to move on} |
| {Release} | {Role}      | {Accepted change} | {Work in this stage} | {Condition to move on} |

How code is built and deployed in these stages is in [CI/CD](cicd.md).

## Work items

| Type           | Used for       | Created by | States in the tracker       |
| -------------- | -------------- | ---------- | --------------------------- |
| {Story or bug} | {Kind of work} | {Role}     | {State} → {State} → {State} |

**Definition of ready** — {What a work item needs before development starts.}

**Definition of done** — {What must be true before a work item is closed.}

## Meetings

| Meeting    | When        | Who     | Result                 |
| ---------- | ----------- | ------- | ---------------------- |
| {Planning} | {Frequency} | {Roles} | {Decision or document} |

## Code review

- {Who reviews, how many approvals, and what the reviewer checks.}

## Releases

| Release type | When        | Approved by | Who is informed, and how |
| ------------ | ----------- | ----------- | ------------------------ |
| {Planned}    | {Schedule}  | {Role}      | {Audience and channel}   |
| {Urgent fix} | {Condition} | {Role}      | {Audience and channel}   |

**Urgent fixes** — {Which stages are shortened or skipped, and what is done afterwards.}

## Tools

| Tool   | Used for  | Address | Access       |
| ------ | --------- | ------- | ------------ |
| {Tool} | {Purpose} | {URL}   | {Group name} |

## Open questions

| Question   | Owner  | Affects                      |
| ---------- | ------ | ---------------------------- |
| {Question} | {Role} | {Resource, role, or process} |
