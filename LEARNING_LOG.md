# Learning log

Newest first. 3–5 lines per session: what I did, what confused me, what's next.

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