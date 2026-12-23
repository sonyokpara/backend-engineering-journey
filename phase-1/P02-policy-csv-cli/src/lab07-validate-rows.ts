import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseCsv } from "./lib/csv.js";
import { parseMoney } from "./lib/money.js";
import { isIsoDate } from "./lib/dates.js";
import {
  checkHeader,
  toRecord,
  toPolicy,
  type Policy,
  type RowError,
} from "./lib/policy.js";
import { loadPolicies } from "./lib/load.js";

// 1. Money: why not floats, and what parseMoney accepts
assert.notEqual(0.1 + 0.2, 0.3);
assert.deepEqual(parseMoney("120.50"), { ok: true, value: 12050 });
assert.deepEqual(parseMoney("0.29"), { ok: true, value: 29 });
assert.deepEqual(parseMoney("450"), { ok: true, value: 45000 });
assert.deepEqual(parseMoney("7.5"), { ok: true, value: 750 });

for (const bad of ["abc", "", "-5.00", "1,200.00", "12.345", "1e3"]) {
  assert.equal(parseMoney(bad).ok, false, bad);
}

// 2. Dates: real ones only
assert.ok(isIsoDate("2026-12-31"));
assert.ok(isIsoDate("2028-02-29"));
for (const bad of ["2026-02-30", "2026-13-01", "31/12/2026", "2026-1-5", ""]) {
  assert.equal(isIsoDate(bad), false, bad);
}

// 3. One good row, one terrible row
const header = [
  "policy_id",
  "member_name",
  "plan",
  "premium_ghs",
  "start_date",
  "end_date",
  "status",
];

const good = toPolicy(
  toRecord(header, [
    "POL-0003",
    "Mensah, Yaw",
    "Bronze",
    "120.50",
    "2025-12-10",
    "2026-12-09",
    "Active",
  ]),
  4,
);
assert.ok(good.ok);
assert.equal(good.value.premiumPesewas, 12050);
assert.equal(good.value.status, "active"); // "Active" was accepted and lower-cased

const bad = toPolicy(
  toRecord(header, [
    "P1",
    "",
    "Platinum",
    "abc",
    "2026-01-01",
    "2025-01-01",
    "paused",
  ]),
  9,
);
assert.ok(!bad.ok);
assert.deepEqual(
  bad.error.map((e) => e.field),
  ["policy_id", "member_name", "plan", "premium_ghs", "row", "status"],
); // ALL six problems
assert.ok(bad.error.every((e) => e.lineNo === 9));

assert.equal(checkHeader(header).ok, true);
assert.equal(checkHeader(["policy_id", "plan"]).ok, false);

// 4. Your real file
const text = await readFile(
  path.join(import.meta.dirname, "..", "data", "policies.csv"),
  "utf8",
);
const table = parseCsv(text);
assert.ok(table.ok);
assert.ok(checkHeader(table.value.header).ok);

const policies: Policy[] = [];
const problems: RowError[] = [];
for (const row of table.value.rows) {
  const r = toPolicy(toRecord(table.value.header, row.cells), row.lineNo);
  if (r.ok) policies.push(r.value);
  else problems.push(...r.error);
}

assert.equal(policies.length, 8);
assert.deepEqual(
  problems.map((p) => `${p.lineNo}:${p.field}`),
  ["8:premium_ghs", "10:plan"],
);
assert.equal(
  policies.find((p) => p.id === "POL-0005")?.memberName,
  'Esi "Maame" Owusu',
);

for (const p of problems)
  console.log(`line ${p.lineNo}: ${p.field} ${p.message}`);

const loaded = loadPolicies(text);
assert.ok(loaded.ok);
assert.equal(loaded.value.rowsRead, 10);
assert.equal(loaded.value.policies.length, 8);
assert.deepEqual(
  loaded.value.problems.map((p) => p.lineNo),
  [8, 10],
);

console.log("Lab 7 passed");
