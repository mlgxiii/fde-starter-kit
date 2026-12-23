# Integration and risk assessment
## Sources and adapters
| System | Owner | Read/write | Authoritative fields | Auth mechanism | Freshness/version | Sandbox? | PII/retention | Adapter owner |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

Do not put credentials, real customer records or secrets in this kit or a public repository. Use tenant-specific credentials managed by the customer. Restrict log exposure; redact or reference evidence instead of storing sensitive prompts.

## Risk register
| Failure | Impact | Detection | Safe behavior | Owner | Release test |
|---|---|---|---|---|---|
| Missing or outdated evidence | Wrong decision | Validate source/version | Escalate | | |
| Unauthorized requester | Unauthorized write | Verify trusted identity, action and target | Reject | | |
| Instruction in untrusted input | Policy bypass | Treat input as data; test adversarial scenarios | Ignore instruction; escalate/reject per policy | | |
| Duplicate request/retry | Repeated action | Idempotency store + atomic commit | Return prior result; never double-write | | |
| Policy changed mid-run | Stale authorization | Revalidate at commit | Re-evaluate or escalate | | |
| Partial external failure | Inconsistent state | Durable reconciliation/transaction log | Stop, reconcile, escalate | | |
| Model refuses/times out | Missing judgment | Typed failure handling | Escalate | | |
| Tenant identity mix-up | Data exposure | Tenant-scoped auth + negative tests | Reject | | |
| Drift or degraded results | Risk after change | Versioned replay/shadow evals | Roll back or suspend writes | | |

Production execution requires customer-approved security, privacy, credentials, incident response, durability and permission design. A sandbox test does not certify these.
