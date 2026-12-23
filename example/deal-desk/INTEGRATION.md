# Moving from the offline example to an integration

The sample is intentionally an offline illustration. No model or Lastware package is imported. Fixture booleans are not trusted production identity or approval evidence.

## Judgy

Consult and pin the [current package documentation](https://github.com/feuersteiner/judgy) for the provider and version you will use. Ask a single narrow question, e.g. whether a non-standard contractual concession is present. Validate input and provenance; map uncertainty, missing evidence, refusal and errors to escalation instead of silently clearing a rule. Calibrate on reviewed positive, negative and ambiguous cases before relying on semantic outputs. Never infer authorization from a model probability.

## Agentests

See the [repository docs](https://github.com/feuersteiner/agentests). The included `.agents/tests/no-unverified-deal/TEST.md` is an example of a written artifact rule, not a compiled test. In a separate Git checkout, install a pinned version, initialize the tool, compile the rule and build labeled pass/fail/skip fixtures for actual artifact paths. Review the compiled rule, validate and evaluate it before enabling commit enforcement. Provider keys may be needed. No model evaluation or compilation was performed in this example. Repository checks cannot replace runtime authorization.

## Benchamel

Consult the [repository docs](https://github.com/feuersteiner/benchamel) and verify that the specific released version supports your desired harness, environment and scoring. Design matched baseline and treatment runs on a synthetic company; freeze the protocol, use independent labels, check final outcomes and evidence, report all costs including semantic calls. Run only with an approved budget. Neither a live agent nor a native Benchamel benchmark was run here.

## Runtime integration

Replace fixtures with trusted, tenant-scoped identity verification, current policy and authoritative approvals. Recheck facts and policy at the commit boundary; validate both action and current resource state, prevent duplicates, audit outcomes, and test reconciliation. Expose one capability to different adapters only once the domain and security owners agree on the contract. Keep production writes disabled until separately authorized and tested. Use review interfaces that display evidence and reasons without owning execution.
