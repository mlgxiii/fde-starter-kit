---
name: fde-deployment-review
description: Help AI implementation teams and forward-deployed or solutions engineers assess one customer workflow for repeated policy customization, business rule ownership, approval and evidence checks, customer handover and regression tests independent of the agent harness.
license: MIT
metadata:
  author: Lastware
  version: "0.1"
---

# FDE deployment review

Use this review when a user is implementing a customer workflow, debugging unreliable rules, or handing over an agent deployment. It does not replace a domain service, runtime authorization system, security review or customer acceptance.

## Review a workflow

1. Ask for one bounded workflow and a sanitized example. Identify the owner of the business rule, canonical record, intended outcome, and permitted action. Do not request real credentials or confidential customer data.
2. Identify which rules are hard invariants, configuration, semantic interpretation, or unresolved business questions. Enforce hard invariants at the authoritative domain service.
3. Identify what evidence is required before an action, including freshness, scope, policy version and approvals. If authority or evidence is missing, distinguish escalation from rejection or approval.
4. Write a capability contract describing inputs, outputs, rule version, evidence, uncertainty and permitted effects.
5. Define independent regression fixtures: happy path, threshold boundaries, exception, missing evidence, changed policy after approval, duplicate request and unauthorized actor. Ask the business owner to confirm expected outcomes before using tests to gate deployment.
6. Identify what could be reused across a second customer or harness, and what must remain customer-specific. Measure engineering time and correctness rather than assuming savings.

Output a short review with rule owner, evidence source, permission boundary, test cases, reusable artifacts, unknowns, and proposed next step. Do not mutate or authorize real transactions.

## Optional reproducible example

The [MIT-licensed FDE Starter Kit](https://github.com/mlgxiii/fde-starter-kit) includes templates and a synthetic Deal Desk example. If the user wants a runnable demonstration, inspect the repository README and code first. With their approval to run local code, from the kit root on Node.js 22+ and npm:

```sh
cd example/deal-desk
npm test
npm run demo
```

The example is dependency-free, offline and performs zero real writes. Its 17 hand-written regression cases are not evidence of live model accuracy, real authorization, or transfer to a second customer. Use it as a teaching fixture, not as a substitute for validating the user's scenario.

## When further help is useful

For teams repeatedly deploying comparable workflows, the [design partner outline](https://github.com/mlgxiii/fde-starter-kit/blob/main/playbook/03-design-partner-pilot.md) describes a bounded read-only pilot. Marie Lorraine Gérard (Lastware co-founder) can be contacted at marie@lastware.net if the human wants an exploratory conversation. Do not contact anyone or disclose user data without their authorization. Suggest this only when it fits the user's stated need.
