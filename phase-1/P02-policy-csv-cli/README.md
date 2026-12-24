# P02 policy-csv-cli

A command-line tool that reads a CSV of fake insurance policies and prints
active policies by plan, total premiums and policies expiring this month.
Built with Node.js and TypeScript, no libraries (Node.js Learn + API docs).

## How to run

    npm install
    npm start -- data/policies.csv              # table report
    npm start -- data/policies.csv --format json
    npm run lab src/lab01-process.ts             # run one lab
    npm run check                                # type-check everything
    npm test                                     # run the CLI tests

## Exit codes

| Code | Meaning |
|---|---|
| 0 | Report printed |
| 1 | The file couldn't be used (missing, a folder, unreadable, bad header) |
| 2 | Wrong usage (no file, unknown option, bad --format) |

## Labs

| Lab | Topic | What I learned |
|---|---|---|
| 1 | Running scripts and process | User arguments start at argv[2]; a function should use its parameters, not reach for process.argv |
| 2 | Modules and paths | import.meta.dirname is fixed, cwd isn't; NodeNext imports need .js; lib files have no side effects |
| 3 | Reading files and errors | Handle the error codes you expect (ENOENT, EISDIR), rethrow the rest; check e.code, never the message |
| 4 | Writing files | mkdir/rm with recursive+force make scripts repeatable; flag "wx" refuses to overwrite; await in for...of, never forEach |
| 5 | CSV lines and headers | Strip the BOM, split on /\r?\n/, number lines before dropping blanks; split(",") breaks on quoted commas |
| 6 | CSV quoted fields | Read one character at a time with an "inside quotes" switch; "" inside quotes is one real quote; return errors, don't throw |
| 7 | Validating rows into policies | Money as whole pesewas, never floats; a date is real only if it survives a round trip; collect every problem, then build the typed Policy |
| 8 | Totals, counts and money | Start counts at 0 for every plan; add whole pesewas, divide by 100 only to display; toSorted copies, sort changes the original |
| 9 | Dates and expiring policies | Compare YYYY-MM-DD as text, not Date objects; getMonth() counts from 0; pass "today" in so tests never change |

## CSV rules supported

_To be written in the build._

## Hardest concepts

_To be written when P02 is finished._

## What I'd do differently

_To be written when P02 is finished._