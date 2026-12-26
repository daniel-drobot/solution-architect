# {System name} — System context

{System name} helps {role} achieve {outcome} by {core capability}.

## System boundary

**Inside the system** — {Responsibilities and information the system owns.}

**Outside the system** — {Who handles the adjacent work and where it passes
between systems.}

## People and external systems

![System context for {System name}](diagrams/system-context.png)

[Open the context diagram](diagrams/system-context.html)

| Participant       | Type            | Role in the process      |
| ----------------- | --------------- | ------------------------ |
| {Role}            | Person          | {Goal or task}           |
| {External system} | Software system | {Capability it provides} |

| From          | Action                          | To                |
| ------------- | ------------------------------- | ----------------- |
| {Role}        | {Requests a specific outcome}   | {System name}     |
| {System name} | {Sends or requests information} | {External system} |

## Containers

![Containers inside {System name}](diagrams/containers.png)

[Open the container diagram](diagrams/containers.html)

| Container               | Kind        | Technology   | Responsibility |
| ----------------------- | ----------- | ------------ | -------------- |
| [{Container name}][app] | Application | {Technology} | {Work it does} |
| {Data store}            | Data store  | {Technology} | {Data it owns} |

[app]: containers/{container}/{container-name}.md

| From             | Action         | To               | Mechanism  |
| ---------------- | -------------- | ---------------- | ---------- |
| {Role}           | {Submits data} | {Container name} | {Protocol} |
| {Container name} | {Stores data}  | {Data store}     | {Protocol} |
