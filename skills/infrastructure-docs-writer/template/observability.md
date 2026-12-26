# {System name} — Observability

[Infrastructure](infrastructure.md)

{System name} sends its metrics, logs, and traces to {monitoring tool}.

## Where to look

| Question                         | Open                 | Tool   | Access       |
| -------------------------------- | -------------------- | ------ | ------------ |
| Is the system healthy now?       | [{Dashboard}]({URL}) | {Tool} | {Group name} |
| Why did a request fail?          | [{Log view}]({URL})  | {Tool} | {Group name} |
| Is the system slower than usual? | [{Dashboard}]({URL}) | {Tool} | {Group name} |

## Data flow

![How telemetry reaches the team](diagrams/observability.png)

[Open the observability diagram](diagrams/observability.html)

| Source          | Signal                     | Collected with     | Sent to | Environments | Kept for |
| --------------- | -------------------------- | ------------------ | ------- | ------------ | -------- |
| {Resource name} | {Metrics, logs, or traces} | {Agent or library} | {Tool}  | All          | {Period} |

## Metrics

| Metric   | What it shows                      | Source          | Target or limit | Dashboard            |
| -------- | ---------------------------------- | --------------- | --------------- | -------------------- |
| {Metric} | {Availability, traffic, or errors} | {Resource name} | {Value}         | [{Dashboard}]({URL}) |

## Performance

| Operation        | Measure                  | Target  | Measured with | Dashboard            |
| ---------------- | ------------------------ | ------- | ------------- | -------------------- |
| {Request or job} | {Percentile, throughput} | {Value} | {Tool}        | [{Dashboard}]({URL}) |

## Logs

| Source          | Location               | Find it with      | Must not contain |
| --------------- | ---------------------- | ----------------- | ---------------- |
| {Resource name} | {Workspace, log group} | {Query or filter} | {Sensitive data} |

**Follow one request** — {The identifier that connects its logs and traces, and where to find it.}

## Alerts

| Alert   | Condition            | Severity | Sent to         | First response      |
| ------- | -------------------- | -------- | --------------- | ------------------- |
| {Alert} | {Limit and duration} | {Level}  | {Role, channel} | {Runbook or action} |

## Incident response

1. {Role} {acknowledges the alert in the agreed time}.
2. {Role} {restores the service, or escalates to another role}.
3. {Role} {informs the affected people}.
4. {Role} {records the cause and the follow-up work}.

## Open questions

| Question   | Owner  | Affects                      |
| ---------- | ------ | ---------------------------- |
| {Question} | {Role} | {Resource, role, or process} |
