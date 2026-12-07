import assert from "node:assert/strict";

type PolicyStatus = "active" | "lapsed" | "cancelled";
type Policy = {
  id: string;
  memberId: string;
  planId: string;
  startDate: string;
  premium: number;
  status: PolicyStatus;
};

const policies: Policy[] = [
  {
    id: "POL-1",
    memberId: "MEM-1",
    planId: "PLN-1",
    premium: 200,
    startDate: "2026-12-01",
    status: "active",
  },
  {
    id: "POL-2",
    memberId: "MEM-2",
    planId: "PLN-2",
    premium: 200,
    startDate: "2026-12-10",
    status: "lapsed",
  },
  {
    id: "POL-3",
    memberId: "MEM-3",
    planId: "PLN-3",
    premium: 300,
    startDate: "2026-11-15",
    status: "cancelled",
  },
];

const statusLabel = (status: PolicyStatus): string => {
  switch (status) {
    case "active":
      return "Active";
    case "cancelled":
      return "Cancelled";
    case "lapsed":
      return "Lapsed (premium unpaid)";
    default: {
      const unhandled: never = status;
      throw new Error(`Unhandled status: ${JSON.stringify(unhandled)}`);
    }
  }
};

const parseAge = (input: number | string): number => {
  const age = typeof input === "number" ? input : Number(input.trim());

  if (!Number.isInteger(age) || age < 0)
    throw new Error(`Bad age (${input}): must be a whole number of 0 or more`);

  return age;
};

const findPolicy = (policies: Policy[], id: string): Policy | undefined => {
  const policy = policies.find((p) => p.id === id);
  if (!policy) return;
  return policy;
};

const describePolicy = (policies: Policy[], id: string): string => {
  const policy = findPolicy(policies, id);
  if (!policy) return `Policy ${id} not found`;
  return `${policy.id}: ${statusLabel(policy.status)}`;
};

if (false) {
  const bad: Policy = {
    id: "POL-9",
    memberId: "MEM-1",
    planId: "PLN-1",
    startDate: "2026-12-01",
    premium: 200,
    //@ts-expect-error TS2322: expired is not assignable to PolicyStatus
    status: "expired",
  };
}

// status labels
assert.equal(statusLabel("active"), "Active");
assert.equal(statusLabel("lapsed"), "Lapsed (premium unpaid)");
assert.equal(statusLabel("cancelled"), "Cancelled");

// parseAge
assert.throws(() => parseAge("abc"), /must be a whole number of 0 or more/);
assert.throws(() => parseAge(-5), /must be a whole number of 0 or more/);
assert.throws(() => parseAge("42abc"), /must be a whole number of 0 or more/);
assert.equal(parseAge("42"), 42);
assert.equal(parseAge(42), 42);
assert.equal(parseAge(" 35 "), 35);
assert.equal(parseAge(0), 0);

// describePolicy
assert.equal(describePolicy(policies, "POL-1"), "POL-1: Active");
assert.equal(describePolicy(policies, "POL-3"), "POL-3: Cancelled");
assert.equal(describePolicy(policies, "POL-5"), "Policy POL-5 not found");

console.log("Lab 6 passed");
