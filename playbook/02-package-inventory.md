# Lastware package notes

The sample itself has **no package dependencies**. Reference the following public projects when creating a real integration. Check the README and source for the version you intend to pin; don't assume a feature in the latest repository exists in a published release.

| Project | Where it may help | Not provided by the offline sample |
|---|---|---|
| [Judgy](https://github.com/feuersteiner/judgy) | Small typed semantic questions; uncertainty and refusal responses; provider metadata | No live provider calls, evidence extraction or calibration |
| [Agentests](https://github.com/feuersteiner/agentests) | Compile a written rule about repository artifacts into checks and eval fixtures; pre-commit verification | Only an authoring example, not compiled or evaluated; no runtime authorization |
| [Benchamel](https://github.com/feuersteiner/benchamel) | Controlled comparisons of coding agents inside a simulated organization | No native benchmark run or comparison in this kit |

Judgy can help interpret narrow questions from documents, but validate actual supported input types and verify that the evidence was not dropped before trusting a result. Agentests checks artifacts, and the domain service is still responsible for hard runtime invariants. Benchamel's repository describes synthetic organizations and a scoring pipeline; consult documentation matching your installed version before using its supported harnesses, simulated tools, scoring mechanisms or cost reporting. If you evaluate a Lastware integration, count all semantic calls in the cost and time metrics, including calls inside it.

## Proposed capability architecture

The versioned contract, customer policy layer, independent verification, adapters, and evidence envelope are design patterns explored by this starter. They are not claims of a released unified Lastware runtime, manifest standard or production security layer. Do not equate synthetic case agreement with cross-customer reuse or production correctness.
