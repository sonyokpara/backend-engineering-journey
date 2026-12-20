# Learning log

Newest first. 3–5 lines per session: what I did, what confused me, what's next.

## 2026-12-20 (Sun) · Week 4
- Did: started P02 policy-csv-cli. Set up the project and sample CSV, finished
  Module 1 (Labs 1–2: process, argv, modules, paths) and Module 2 (Labs 3–4:
  reading and writing files). Added the README skeleton and the full issue #2 checklist.
- Learned: user arguments start at argv[2], and a function should use its
  parameters, not reach for process.argv. import.meta.dirname is fixed but cwd
  changes with where you run the command. Handle the fs error codes you expect
  (ENOENT, EISDIR) and rethrow the rest. rm/mkdir with recursive+force make
  scripts repeatable; await in for...of, never forEach.
- Confused by: "type": "commonjs" breaking the type check, and an error code
  typo (EN0ENT with a zero) that TypeScript couldn't catch because e.code is
  just a string. Copy codes from the error output, don't type them.
- Next: Labs 5–6 tomorrow (CSV lines and the quoted-field state machine).

## 2026-12-18 (Fri) · Week 4
- Did: finished P01. Labs 8–15 (utility types, as const, classes, generics,
  predicates and errors, async), wrote the README reflections, closed issue #1.
- Learned: types vanish at runtime, so unknown data must be checked with real
  code. Promise.all made 5 calls 5× faster. Read assert output before editing.
- Confused by: narrowing unknown (&& vs ||), #private vs private, and why a
  type like Promise<void> can't be used as a value.
- Next: P02 policy-csv-cli. Set up the folder and read the CSV parsing chapter.

## 2026-11-29 (Sun) · Week 1
- Did: set up the repo, GitHub board, labels and milestones; finished Lab 1 (setup and the compiler).
- Learned: tsx strips types but doesn't check them, so I also need npm run check.
- Confused by: why @ts-expect-error lines still run at runtime (fixed with if (false) { }).
- Next: Week 2. TTE ch. 4 and Labs 2–3.