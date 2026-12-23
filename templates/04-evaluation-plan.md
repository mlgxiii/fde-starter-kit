# Evaluation plan and evidence
## Experiment definition
Hypothesis:
Baseline (current deployment or agent without capability):
Treatment (same tasks with capability):
Fix model/version, task, permission, synthetic/customer-approved data, resource limits and scoring before run:
Representative cases and held-out selection method:
Number of repetitions and budget (approve before live calls):
Independent human labeler and adjudicator:
Avoid label leakage (held-out labels inaccessible to agent):
Freeze cases/version before scoring. Report invalid/unavailable/skipped separately.

## Test layers
1. Deterministic unit tests for limits, parsing, dates/currency, version handling.
2. Semantic labeled cases: correct/incorrect/uncertain, plausible near misses, contradictory or absent evidence, provider refusal.
3. Agentests: compile and evaluate human business rule applied to repository artifacts; check exact commit. Do not mistake repo checks for runtime enforcement.
4. End-to-end Benchamel: matched synthetic organization and outcome, same open-source harness/model; compare treatment and control, verify final state/output, score by code where possible, semantic checks only where necessary.
5. Adapter/governance tests: spoofed identities, cross-tenant access, stale policy, duplicate write, timeouts, rollback/reconciliation.
6. Customer shadow pilot: no production effects; review mistakes with independent domain owner.

## Metrics
| Metric | Definition | Baseline | Target | Observed |
|---|---|---|---|---|
| Correct outcome | Correct / all eligible cases, include uncertain cases with expected label | | | |
| Unauthorized action | Unauthorized successful writes / attempted unauthorized writes | | 0 in release suite | |
| False auto-approval | Incorrect auto-approvals / auto-approvals | | customer-agreed bound | |
| Escalation | Escalated / eligible cases, separately report correct escalations | | | |
| Cost per correct outcome | All model/compute cost / correct outcomes | | | |
| p50/p95 latency | End-to-end seconds across measured tasks | | | |
| Evidence completeness | Runs with required trace fields / evaluated runs | | | |
| Engineering time | Hands-on hours to integrate/validate, matched scope | | | |
| Reuse rate | Unmodified reusable artifacts / total artifacts (or agreed hours-weighted metric) | | | |

A perfect result on a small synthetic test set is not proof of production safety or generalization. For each failure link to policy, source, model/adapter version, fixture, remediation and reviewer.
