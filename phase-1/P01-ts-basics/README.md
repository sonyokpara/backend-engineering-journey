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

_To be written when P01 is finished._

## What I'd do differently

_To be written when P01 is finished._