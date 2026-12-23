# The FDE deployment lifecycle

| Phase | Question | Repeatable deliverable | Lastware fit |
|---|---|---|---|
| Discovery | Which workflow actually matters? | Decision canvas, owner, baseline KPI, cost of error | Playbook/template; no built Lastware discovery product |
| Context | Where are the authoritative facts? | Source/permission inventory, input schema, freshness and provenance | Context composition exploration; documented manual step now |
| Translate | What business policy is being implemented? | Versioned capability contract, policy, expected cases | Agentests TEST authoring for artifacts; capability format proposed |
| Build | What should be deterministic vs semantic? | Typed input/output; narrow semantic questions; deterministic policy code | Judgy available; runtime policy/execution must be supplied |
| Evaluate | Which implementation is better? | Labeled cases, baseline/control, held-out tests, end-to-end benchmark | Agentests repo checks + Benchamel simulated orgs |
| Deploy | Who may do what and when? | Explicit permissions, dry-run, approval/escalation, idempotency, trace | Adapter/runtime gap; customer platform remains source of truth |
| Maintain | What changed and did it break expectations? | Versioned config, regression replay, evidence and owner/runbook | Agentests on commits; evidence/control plane proposed |
| Reuse | Can the next FDE deploy it faster? | Reusable base + customer overlay + harness adapter | Capability packaging/registry proposed |

## Candidate workflow prioritization — hypothesis
Rank each from 1–5 on frequency, cost of wrong outcome, access to evidence, policy clarity, reuse potential and ability to measure results. Subtract implementation difficulty and sensitivity (1–5 each). Use the score to compare candidates, not as authorization to deploy. An absent policy owner, no legal access to data or inability to safely reverse/approve an action is a blocking gate, regardless of score.

## First recipes to ship
1. Deal desk: exception requests, discounts and approvals.
2. Support: entitlement and refund recommendation.
3. Procurement: policy-compliant request and vendor approval.
4. Finance operations: invoice/purchase order discrepancy review.
5. Contract operations: evidence-backed obligation extraction and routing.

Do not give a model authority to issue payments, create commitments or alter records. For initial recipes, output recommendations with evidence and escalate when required; actual writes must occur through customer-authorized systems and verified commit boundaries.
