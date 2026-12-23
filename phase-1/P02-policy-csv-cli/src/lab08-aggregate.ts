import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { loadPolicies } from "./lib/load.js";
import { formatGhs } from "./lib/money.js";
import { activeOnly, countByPlan, totalPremiums } from "./lib/report.js";
import type { Policy } from "./lib/policy.js";

// load the real file (one line, thanks to lab 7)
const text = await readFile(
  path.join(import.meta.dirname, "..", "data", "policies.csv"),
  "utf8",
);
const loaded = loadPolicies(text);
assert.ok(loaded.ok);
const { policies, problems, rowsRead } = loaded.value;
assert.equal(rowsRead, 10);
assert.equal(policies.length, 8);
assert.equal(problems.length, 2);

// 1. Only active policies
const active = activeOnly(policies);
assert.deepEqual(
  active.map((p) => p.id),
  ["POL-0001", "POL-0002", "POL-0003", "POL-0004", "POL-0006", "POL-0010"],
);

// 2. Count by plans, every plans shows, even with 0
assert.deepEqual(countByPlan(active), { Bronze: 3, Silver: 2, Gold: 1 });
assert.deepEqual(countByPlan([]), { Bronze: 0, Silver: 0, Gold: 0 });

// 3. Total in pesewas, format only for display
assert.equal(totalPremiums(active), 131150);
assert.equal(totalPremiums([]), 0);
const shown = formatGhs(totalPremiums(active));
assert.ok(shown.endsWith("1,311.50"), shown);
assert.ok(formatGhs(29).endsWith("0.29"));

// 4. Sort by premium, highest first; original unchanged
const byPremium = active.toSorted(
  (a, b) => b.premiumPesewas - a.premiumPesewas || a.id.localeCompare(b.id),
);
assert.equal(byPremium[0]?.id, "POL-0001");
assert.equal(byPremium.at(-1)?.id, "POL-0010");
assert.equal(active[0]?.id, "POL-0001");

// 5. Group by plan with a Map
const byPlan = new Map<Policy["plan"], Policy[]>();
for (const p of active) byPlan.set(p.plan, [...(byPlan.get(p.plan) ?? []), p]);
assert.deepEqual(
  byPlan.get("Silver")?.map((p) => p.id),
  ["POL-0002", "POL-0004"],
);

console.log("total premiums:", shown);
console.log("Lab 8 passed");
