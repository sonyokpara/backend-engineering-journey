import assert from "node:assert/strict";

let s1 = "active"; // my prediction: string
const s2 = "active"; // my prediction: "active"
let n1 = 250; // my prediction: number
const n2 = 250; // my prediction: 250
const policy = { status: "active" }; // my prediction: {status: string}
const statuses = ["active", "lapsed"]; // my prediction: string[]
const statusesConst = ["active", "lapsed"] as const; // my prediction: readonly ["active", "lapsed"]
const policyConst = { status: "active" } as const; // my prediction {readonly status: "active"}

const PLAN_TIERS = ["bronze", "silver", "gold"] as const;
type PlanTier = (typeof PLAN_TIERS)[number];

type PolicyStatus = "active" | "lapsed" | "cancelled";
type Policy = {
  readonly id: string;
  memberId: string;
  planId: string;
  startDate: string;
  premium: number;
  status: PolicyStatus;
};

const policies: Policy[] = [
  {
    id: "POL-0001",
    memberId: "MEM-001",
    planId: "PLN-001",
    premium: 200,
    startDate: "2026-12-01",
    status: "active",
  },
  {
    id: "POL-0002",
    memberId: "MEM-002",
    planId: "PLN-002",
    premium: 250,
    startDate: "2026-12-10",
    status: "active",
  },
  {
    id: "POL-0003",
    memberId: "MEM-003",
    planId: "PLN-003",
    premium: 300,
    startDate: "2026-11-15",
    status: "lapsed",
  },
];

const myPolicy: Policy = {
  id: "POL-001",
  memberId: "MEM-010",
  planId: "PLN-001",
  premium: 250,
  startDate: "2020-12-11",
  status: "active",
};

const totalPremium = (policies: readonly Policy[]): number => {
  const total = policies.reduce((sum, p) => sum + p.premium, 0);

  if (false) {
    // @ts-expect-error TS2339: 'push' does not exist on type 'readonly Policy[]'
    policies.push(myPolicy);
  }
  return total;
};

const statusLabel = (s: PolicyStatus) => s;

if (false) {
  //@ts-expect-error TS2345: policy.status was widened to string
  statusLabel(policy.status);
}
statusLabel(policyConst.status); // works: as const kept "active"

if (false) {
  //@ts-expect-error TS2540: Cannot reassign 'id' because it is readonly
  myPolicy.id = "POL-001";

  //@ts-expect-error TS2322: 'platinum' is not a plan tier
  const badTier: PlanTier = "platinum";

  const myTier: PlanTier = "bronze"; // works: 'bronze' is a valid plan tier
}

assert.equal(totalPremium(policies), 750);
assert.equal(PLAN_TIERS.length, 3);
assert.equal(PLAN_TIERS.includes("gold"), true);

console.log("Lab 9 passed");
