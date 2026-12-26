# {System name} — Infrastructure

- Updated: {YYYY-MM-DD}
- Owner: {Role that keeps this infrastructure running}
- Sources: {Infrastructure code, pipelines, and documents, with the one that wins first}

{System name} runs on {cloud or hosting provider} in {region}. {One sentence on what the infrastructure serves.}

## Contents

| Page                              | What it answers                                        |
| --------------------------------- | ------------------------------------------------------ |
| [Roles](roles.md)                 | Who is on the team, and what may each role access?     |
| [CI/CD](cicd.md)                  | How does a code change reach the end users?            |
| [Observability](observability.md) | Where are the metrics, logs, dashboards, and alerts?   |
| [SDLC](sdlc.md)                   | How does the team take work from an idea to a release? |

## Overview

![Resources and roles of {System name}](diagrams/infrastructure.png)

[Open the infrastructure diagram](diagrams/infrastructure.html)

## Environments

| Environment  | Purpose          | Address | Account or resource group | Differences from {Production} | Status |
| ------------ | ---------------- | ------- | ------------------------- | ----------------------------- | ------ |
| {Production} | {Who uses it}    | {URL}   | {Name}                    | —                             | Live   |
| {Test}       | {What it is for} | {URL}   | {Name}                    | {Size, data, or missing part} | Live   |

## Resources

| Resource        | Service         | Name in the cloud | Purpose        | Environments | Owner       | Status  |
| --------------- | --------------- | ----------------- | -------------- | ------------ | ----------- | ------- |
| {Resource name} | {Cloud service} | {Name}            | {What it does} | All          | {Team role} | Live    |
| {Resource name} | {Cloud service} | {Name}            | {What it does} | {Production} | {Team role} | Planned |

## Connections

| From            | Action                 | To              | Protocol   | Authentication                       |
| --------------- | ---------------------- | --------------- | ---------- | ------------------------------------ |
| {End users}     | {Open the application} | {Resource name} | {Protocol} | {Sign-in method}                     |
| {Resource name} | {Reads and writes}     | {Resource name} | {Protocol} | {Managed identity, key, or IAM role} |

## Infrastructure as code

| Tool   | Location           | Manages                | Applied by         |
| ------ | ------------------ | ---------------------- | ------------------ |
| {Tool} | {Repository, path} | {Resources it creates} | {Pipeline or role} |

**Managed by hand** — {Resources that no code creates, and who changes them.}

## Backup and recovery

| Resource        | Backup              | Kept for | How to restore     |
| --------------- | ------------------- | -------- | ------------------ |
| {Resource name} | {Method, frequency} | {Period} | {Runbook or steps} |

## Open questions

| Question   | Owner  | Affects                      |
| ---------- | ------ | ---------------------------- |
| {Question} | {Role} | {Resource, role, or process} |
