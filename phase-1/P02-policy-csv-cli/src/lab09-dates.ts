import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadPolicies } from "./lib/load.js";
import { monthKey, toIsoDate, daysBetween } from "./lib/dates.js";
import { activeOnly, expiringInMonth, buildReport } from "./lib/report.js";

// 1. See the trap: date-only text means midnight UTC
const utc = new Date("2026-12-01");
assert.equal(utc.toISOString(), "2026-12-01T00:00:00.000Z");
console.log("On this computer, 2026-12-01 UTC is", utc.toString());

// 2. Today, build from local parts
const today = new Date(2026, 11, 18);
assert.equal(monthKey(today), "2026-12");
assert.equal(toIsoDate(today), "2026-12-18");
assert.equal(monthKey(new Date(2027, 0, 5)), "2027-01");

// 3. Days between two dates
assert.equal(daysBetween("2026-12-18", "2026-12-31"), 13);
assert.equal(daysBetween("2026-12-18", "2026-12-09"), -9);
assert.equal(daysBetween("2026-12-31", "2027-01-01"), 1);
assert.equal(daysBetween("2028-02-28", "2028-03-01"), 2);

// 4. The renewal list
const text = await readFile(
  path.join(import.meta.dirname, "..", "data", "policies.csv"),
  "utf8",
);
const loaded = loadPolicies(text);
assert.ok(loaded.ok);
const active = activeOnly(loaded.value.policies);

const dec = expiringInMonth(active, today);
assert.deepEqual(
  dec.map((p) => [p.id, p.daysLeft]),
  [
    ["POL-0003", -9],
    ["POL-0006", 1],
    ["POL-0001", 13],
  ],
);
assert.deepEqual(
  expiringInMonth(active, new Date(2027, 2, 1)).map((p) => p.id),
  ["POL-0002"],
);
assert.deepEqual(expiringInMonth(active, new Date(2027, 1, 10)), []);

// 5. The whole report in one object
const report = buildReport(loaded.value.policies, today);
assert.equal(report.month, "2026-12");
assert.equal(report.activeCount, 6);
assert.equal(report.totalPesewas, 131150);
assert.equal(report.expiring.length, 3);

console.log("Lab 9 passed");
