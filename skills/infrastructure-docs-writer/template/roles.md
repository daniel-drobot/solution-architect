# {System name} — Roles

[Infrastructure](infrastructure.md)

Team access to {System name} is granted through groups in {identity provider}.

## Overview

![Roles, groups, and access of {System name}](diagrams/roles.png)

[Open the roles diagram](diagrams/roles.html)

## Roles

| Role          | Responsibility                  | Decides              | Held by                 |
| ------------- | ------------------------------- | -------------------- | ----------------------- |
| {Owner}       | {Outcome this role answers for} | {Decisions it makes} | {Person, team, or link} |
| {Stakeholder} | {Outcome this role answers for} | {Decisions it makes} | {Person, team, or link} |
| {Manager}     | {Outcome this role answers for} | {Decisions it makes} | {Person, team, or link} |
| {Engineer}    | {Work this role does}           | {Decisions it makes} | {Person, team, or link} |
| {QA}          | {Work this role does}           | {Decisions it makes} | {Person, team, or link} |

## Groups

| Group        | Identity provider   | Roles in the group | Membership managed by | Status |
| ------------ | ------------------- | ------------------ | --------------------- | ------ |
| {Group name} | {Identity provider} | {Engineer}         | {Role or automation}  | Live   |

## Access

| Group        | Resource or tool | Environment  | Permission                | How it is granted           |
| ------------ | ---------------- | ------------ | ------------------------- | --------------------------- |
| {Group name} | {Resource name}  | {Test}       | {Built-in or custom role} | Permanent                   |
| {Group name} | {Resource name}  | {Production} | {Built-in or custom role} | {On request, with approval} |

## Service identities

| Identity        | Used by                | Resource        | Permission                |
| --------------- | ---------------------- | --------------- | ------------------------- |
| {Identity name} | {Resource or pipeline} | {Resource name} | {Built-in or custom role} |

## Application user groups

| Group        | Identity provider   | Who belongs to it | What it allows in the product |
| ------------ | ------------------- | ----------------- | ----------------------------- |
| {Group name} | {Identity provider} | {Product users}   | {Capability}                  |

## Access changes

| Situation               | Who asks | Who approves | What happens                       |
| ----------------------- | -------- | ------------ | ---------------------------------- |
| Someone joins           | {Role}   | {Role}       | {Groups added, and where}          |
| Someone changes role    | {Role}   | {Role}       | {Groups added and removed}         |
| Someone leaves          | {Role}   | {Role}       | {Accounts and keys removed, when}  |
| Emergency access needed | {Role}   | {Role}       | {How it is granted, logged, ended} |

## Open questions

| Question   | Owner  | Affects                      |
| ---------- | ------ | ---------------------------- |
| {Question} | {Role} | {Resource, role, or process} |
