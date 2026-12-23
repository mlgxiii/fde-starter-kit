# Release gates and handoff
Mode | Allowed | Release gate
---|---|---
Offline | Synthetic fixture testing only | Approved contract + labeled dev and held-out set
Shadow | Read-only recommendation, no writes or external sends | Approved customer data scope, complete audit traces, benchmark and domain review
Guarded live | Human-approved allowed writes | Independent security/authorization review, idempotent actual writes, rollback/reconciliation rehearsal, documented approvals
Delegated live | Specifically authorized routine operations | Customer-defined risk and performance gates, monitored escalation, kill switch, owner sign-off

Never advance automatically on score alone. Promotion must be approved by the customer and recorded.

## Handoff checklist
- [ ] Capability and customer overlay version pinned
- [ ] Data access and authorization approved; secrets outside Git
- [ ] Known wrong/unknown/refusal cases evaluated and understood
- [ ] Baseline vs treatment evidence and remaining limits reviewed
- [ ] Monitoring, alert thresholds, incident owner and rollback plan agreed
- [ ] Customer operator demonstrated one success, one escalation and one rollback/safe failure
- [ ] Installation/update instructions, adapter contract and ownership mapped
- [ ] Runbook, escalation and change procedure accepted
- [ ] Non-reusable work distinguished from portable primitives
- [ ] Permission to release any redacted reusable assets separately obtained

## Maintenance
Record a change request, version the affected policy/adapter/model, rerun independent held-out regression tests; inspect shadow outcomes before promoting; keep prior version and rollback procedure. Version policy and evidence independently of model/harness.
