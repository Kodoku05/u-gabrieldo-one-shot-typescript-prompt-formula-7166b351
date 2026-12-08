import { mkdirSync, writeFileSync } from "node:fs";

const formula = "You are a senior TypeScript engineer. Build [APP]: [one sentence — what it does, for whom, and its 3 core features]. One pass: decide ambiguities yourself; ask nothing, stop for no approval. Non-negotiable: strict mode on; no `any`, no `as`, no `@ts-ignore`, no `eslint-disable`; every function fully typed; every error handled — no empty catch, swallowed rejection, or silent fallback; no stubs or TODOs — every feature works end to end. Tests: unit tests for every pure function and edge case, one happy-path test per feature; all pass. Verify before shipping: run `npm run build`, `npm run lint`, `npm test` until all three pass clean; then run the app and exercise every feature yourself. Proof of done: paste the three commands' full output plus a checklist of each feature verified working. Failing gate: fix and re-run — never report done with a gate failing. Variants: MINIMAL — skip integration tests. STRICT — add `npm run typecheck` and end-to-end tests.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
