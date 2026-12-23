# Lastware — FDE Starter Kit

**Ship the first deployment. Reuse what you learn on the tenth.**

A practical starter kit for forward-deployed engineers, solutions engineers and AI implementation teams turning customer requirements into testable business capabilities. Start with one bounded workflow: capture the customer's actual rules, separate those rules from the agent, and define how you'll verify decisions before integrating the capability into your stack.

This is a technical preview: templates plus an executable, offline reference example. Not a new harness, framework or production authorization system.

## Use this kit with an AI agent

- [Agent-readable index (`llms.txt`)](llms.txt): concise project facts, limits and links to the relevant documentation.
- [FDE deployment review skill](skills/fde-deployment-review/SKILL.md): an opt-in review for agent platforms supporting the [Agent Skills format](https://agentskills.io/), or a plain Markdown checklist for any assistant. It helps teams identify rule owners, authorization boundaries, evidence and independent regression cases for one workflow.

Neither file grants permissions or contacts anyone. The review does not claim the kit is a production authorization system, and it works without sharing customer secrets.

## Try it in five minutes

**Requirements:** Node.js 22+ and npm. No dependencies to install, API keys, model calls, database, external writes or paid services.

From the extracted kit / repository root:

```sh
cd example/deal-desk
npm test
npm run demo
```

The sample recommends whether a synthetic sales discount should be approved, rejected or escalated for review. It separates deterministic discount limits from a simulated semantic assessment of contract risk. The policy is versioned; actor permissions and approval/evidence flags are simulated. No real transaction is authorized or executed.

| Example input | Recommendation | Why |
|---|---|---|
| 10% discount, complete evidence | Approve | At the automatic approval limit |
| 15%, agent claims someone approved it | Escalate | Claim is not verified approval |
| 15%, simulated verified approval | Approve | In allowed exception range |
| 21%, even with approval | Reject | Exceeds hard limit |
| Missing evidence or uncertain interpretation | Escalate | Do not infer permission from uncertainty |

Reproduced on Node 24.24.0: **17/17 hand-written regression tests passed**; the six demo scenarios execute zero writes. These are fixtures for the offline example, not a model performance or cross-customer benchmark.

### Inspect the example

- [`policy.json`](example/deal-desk/policy.json): version and threshold values (basis points, 1000 = 10%).
- [`recommend.mjs`](example/deal-desk/recommend.mjs): a small, independent decision function.
- [`recommend.test.mjs`](example/deal-desk/recommend.test.mjs): positive, boundary, exception and failure cases.
- [`capability.json`](example/deal-desk/capability.json): illustrative capability metadata, not a formal standard.
- [`INTEGRATION.md`](example/deal-desk/INTEGRATION.md): what a real integration would require.

For a quick exercise, read the tests, then in a disposable copy change the automatic threshold from 1000 to 1200. Run the tests again: the 1001-basis-point case should no longer match its old expectation. The policy change is intentional; the failing old expectation tells you which behaviour must be reviewed. Restore the original copy or version the change and explicitly approve revised expectations. A test passing after a policy change isn't proof that its new expectation is correct.

## From customer discovery to a reusable deployment

1. [Discovery canvas](templates/01-discovery.md): identify business owner, rules, authoritative evidence and actual failure modes. Surface ambiguities before writing code.
2. [Capability contract](templates/02-capability-contract.json): specify the input/output, versioned policy, evidence, uncertainty and permission boundaries.
3. [Integration and risk](templates/03-integration-and-risk.md): establish sources of record, access and the write boundary.
4. [Evaluation plan](templates/04-evaluation-plan.md) + [case register](templates/fixtures.csv): agree on correct outcomes, independent labels, baseline and failure cases.
5. [Rollout and handoff](templates/05-rollout-and-handoff.md): work offline, then shadow; only enable production effects after customer approval and independent verification.
6. [Field log](templates/06-field-log.md): track engineering time, what was reusable, and what should be redesigned.

[Read the deployment playbook](playbook/01-lifecycle.md) for how the artifacts fit together.

## Architecture

```text
Agent or solution interface
            |
     Typed capability input
            |
   +-------------------------+
   | Customer-owned policy   |
   | Deterministic checks    |
   | Narrow semantic judgment|
   | Decision + reasons      |
   +-------------------------+
            |
    Independent verification
            |
 Customer system of record / approved action boundary
```

The sample implements only the middle decision function, in shadow mode. Real provider adapters, persistent evidence, trusted identity, execution-time checks, and cross-harness integration are work for the deployment. Keep hard invariants at the authoritative domain service; authorization must never rely on the model's claim alone.

## Where Lastware's existing projects fit

- [Judgy](https://github.com/feuersteiner/judgy) — typed semantic decisions, with uncertainty/refusal handled explicitly.
- [Agentests](https://github.com/feuersteiner/agentests) — turns written rules into repository checks with eval fixtures; it does not authorize runtime transactions.
- [Benchamel](https://github.com/feuersteiner/benchamel) — compares coding agents in simulated organizations; verify the installed version and supported harness before planning an experiment.

These are optional integration paths, not dependencies of the offline sample. No live model or package integration was exercised here. See [package notes](playbook/02-package-inventory.md) for what is available and what remains a hypothesis.

## Work with us: design partners

Are you deploying agents across customers, departments or different harnesses? We want to understand which business rules, approval checks and regression cases your team has to rebuild every time.

We're looking for implementation teams with one concrete workflow: for example, deal approval, purchase approval, refund eligibility or missing contract evidence. Together, we can scope a small, read-only pilot and evaluate whether reusable rules and independent verification reduce deployment effort without sacrificing correctness.

**[Let's chat about your deployment](mailto:marie@lastware.net?subject=FDE%20Starter%20Kit%20-%20design%20partner)**

In your first note, share which workflow you're implementing, what you have to rebuild, and what evidence you use to verify the result. No credentials, real customer data or confidential policy documents, please.

[Design partner outline](playbook/03-design-partner-pilot.md)
