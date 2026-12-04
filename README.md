# Objection! — Courtroom Trainer

A static, client-side classroom trainer for fictional John Brown trial exercises. Dialogue is invented, not historical testimony. Modern mock-trial evidence principles are simplified; the teacher's rules and rulings control. No federal criminal statutes are applied to the historical Virginia charges. The bank uses 23 teaching patterns with eight topical variations each, not 184 independently researched historical accounts. A qualified teacher should review the scenarios for the team's rules before use.

## Run locally

Use Node 22 or newer, then run `npm ci`, `npm run dev`, `npm test`, `npm run lint`, and `npm run build`. Progress and theme are stored in the browser's localStorage; clearing browser data removes them. Export progress from the dashboard before resetting.

## Add a scenario

Edit `src/bank.ts`. Each template records the examination, witness context, prompt, answer, accepted `grounds` (strongest first), explanation, why a common alternative fails, a rephrase, and whether the objection targets the question or an answer. Templates are expanded across the `topics` list and assigned fictional witnesses; to add truly independent cases, add explicit `Scenario` objects to the exported bank instead. Ground names must match `rules` exactly. Include enough facts to make each ruling defensible, identify the purpose of any out-of-court statement, and never imply fictional dialogue is verified historical testimony. Run all checks and have the teacher review new material.

`src/engine.ts` contains local grading, typo matching, adaptive selection, and statistics. `src/simulation.ts` owns transcript formatting; the UI and browser persistence are in `src/main.tsx`. The Pages workflow builds and deploys `dist` with relative asset paths.
