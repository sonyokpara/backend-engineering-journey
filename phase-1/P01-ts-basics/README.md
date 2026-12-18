# P01 ts-basics

15 TypeScript labs based on *Total TypeScript Essentials* (Matt Pocock) and
*Programming TypeScript* (Boris Cherny), using health insurance data
(members, policies, claims).

## How to run

    npm install
    npm run lab src/lab01-setup.ts   # run one lab
    npm run check                    # type-check every lab

## Labs

| Lab | Topic | What I learned |
|---|---|---|
| 1 | Setup and the compiler | Types are erased at compile time; runtime data still needs checking |
| 2 | Object types and aliases | Excess property checks only apply to object literals |
| 3 | Arrays, tuples and Map | Importing a value runs its whole file; noUncheckedIndexedAccess makes list[i] possibly undefined |
| 4 | Function parameters | Default vs optional vs rest; round money explicitly (200 * 1.15 isn't exactly 230) |
| 5 | Function types and callbacks | A function can return a function (closure); every() combines filters with AND |
| 6 | Unions, literals and narrowing | typeof narrows inside a branch; Number() is stricter than parseInt() |
| 7 | unknown, never and discriminated unions | A never check finds missing cases; test validators with bad input |
| 8 | Objects and utility types | Derive input types from one model; types never strip fields at runtime |
| 9 | Mutability and as const | let widens, const keeps literals; readonly and as const have no runtime effect |
| 10 | Interfaces and a generic repository | implements checks a class against a contract; #private hides data behind methods |
| 11 | Inheritance, override and a factory | One call, many behaviours (polymorphism); a factory decides which class to create |
| 12 | One source of truth | Derive types from values (typeof, keyof); types can't be checked at runtime |
| 13 | Generic functions and types | <T> keeps the caller's type flowing through; K extends keyof T limits keys to real properties |
| 14 | Type predicates, assertion functions and errors | Predicates teach TypeScript what a check proved; Result reports all errors, throw stops at the first |
| 15 | Async data loading | Promise.all runs independent calls together (5× faster here); always await assert.rejects |
 
## Hardest concepts

- **Types vs values.** Types disappear when the code runs. I used `Promise<void>`
  as a value in Lab 12 and ended up comparing against the Promise constructor.
  Anything that must be checked at runtime needs real code, not a type.
- **Narrowing `unknown` safely.** In Lab 14 I mixed up `&&` and `||` and inverted
  the date check, so bad data passed. Each condition has to say exactly what
  "invalid" means.
- **`@ts-expect-error` and error codes.** The line still runs, so it goes inside
  `if (false) { }`, and each line should fail for one reason only.
- **`#private` vs `private`.** `#private` is enforced by JavaScript itself, so
  touching it outside the class is a syntax error, not a type error.
- **Generics.** `<T>` keeps the caller's type; `K extends keyof T` limits
  keys to real properties. It took a few labs to read these naturally.
- **Async.** Independent calls go in `Promise.all` (5× faster in Lab 15),
  `allSettled` when some may fail, and timers must be cleared in `finally`.

## What I'd do differently

- Run the lab after every small change instead of writing everything first.
- Read the assertion message (`actual` vs `expected`) before changing code.
  `1 !== 4` in Lab 15 pointed straight at the inverted condition.
- Keep each lab self-contained. Importing a value from Lab 2 ran all of Lab 2.
- Use `deepEqual` for arrays and objects, and pass a regex or error class to
  `assert.throws`, never a string.
- Never amend a commit that's already pushed (the merge commit after Lab 7).
- Commit the data files with the lab that uses them.

## Result

Finished 16 Dec 2026 (target 15 Dec, hard stop 17 Dec). 15 labs, all passing
`npm run check`.