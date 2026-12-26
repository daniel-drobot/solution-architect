# {Product name} — Technology and quality requirements

[Requirements](requirements.md)

## Technology stack

| Layer         | Technology   | Constraint or reason | Phase | Status   |
| ------------- | ------------ | -------------------- | ----- | -------- |
| {Mobile app}  | {Technology} | {Why, or its limits} | P1    | Approved |
| {Backend}     | {Technology} | {Why, or its limits} | P1    | Proposed |
| {Integration} | {Provider}   | {Why, or its limits} | P2    | Pending  |

## Security

| ID         | Requirement                                      | Phase | Status   |
| ---------- | ------------------------------------------------ | ----- | -------- |
| NFR-SEC-01 | {Who may access what, and under which condition} | P1    | Proposed |

## Performance and capacity

| ID          | Operation   | Limit                  | Measured under          | Phase | Status   |
| ----------- | ----------- | ---------------------- | ----------------------- | ----- | -------- |
| NFR-PERF-01 | {Operation} | {Time, rate or volume} | {Network, device, load} | P1    | Proposed |

## Data

### Migration

| Source   | Data included | Data excluded | Check before cutover |
| -------- | ------------- | ------------- | -------------------- |
| {System} | {Records}     | {Records}     | {Verification}       |

### Retention

| Data        | Kept for | Starts from | Then                    | Status   |
| ----------- | -------- | ----------- | ----------------------- | -------- |
| {Data type} | {Period} | {Event}     | {Deleted or anonymized} | Proposed |

## User interface

| ID        | Requirement                                             | Phase | Status   |
| --------- | ------------------------------------------------------- | ----- | -------- |
| NFR-UI-01 | {Theme, language, accessibility, browser or OS version} | P1    | Approved |

## Backup and recovery

| Data        | Backup              | Maximum data loss (RPO) | Maximum downtime (RTO) | Status  |
| ----------- | ------------------- | ----------------------- | ---------------------- | ------- |
| {Data type} | {Method, frequency} | {Period}                | {Period}               | Pending |

## Open questions

| Question   | Owner  | Blocks                |
| ---------- | ------ | --------------------- |
| {Question} | {Name} | {Requirement or page} |
