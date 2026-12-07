import assert from "node:assert/strict";

type Policy = {
  id: string;
  memberId: string;
  planId: string;
  startDate: string;
  premium: number;
};

type Member = {
  readonly id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone?: string;
};

type PolicyFilter = (policy: Policy) => boolean;

/** Builds a filter that keeps policies with a premium above the amount*/
const premiumAbove =
  (amount: number): PolicyFilter =>
  (p) =>
    p.premium > amount;

/** Builds a filter that keeps policies with a start date after the date*/
const startedAfter =
  (date: string): PolicyFilter =>
  (p) =>
    p.startDate > date;

const filterPolicies = (
  policies: Policy[],
  ...filters: PolicyFilter[]
): Policy[] => policies.filter((p) => filters.every((filter) => filter(p)));

const policies: Policy[] = [
  {
    id: "POL-0001",
    memberId: "MEM-001",
    planId: "PLN-001",
    premium: 200,
    startDate: "2026-12-01",
  },
  {
    id: "POL-0002",
    memberId: "MEM-002",
    planId: "PLN-002",
    premium: 250,
    startDate: "2026-12-10",
  },
  {
    id: "POL-0003",
    memberId: "MEM-003",
    planId: "PLN-003",
    premium: 300,
    startDate: "2026-11-15",
  },
  {
    id: "POL-0004",
    memberId: "MEM-003",
    planId: "PLN-003",
    premium: 350,
    startDate: "2027-01-10",
  },
];

const member3Policies = filterPolicies(
  policies,
  (p) => p.memberId === "MEM-003",
);

if (false) {
  const isKofi = (m: Member) => m.firstName === "Kofi";

  //@ts-expect-error TS2345: type of member is not assignable to type of policy
  filterPolicies(policies, isKofi);
}

const ids = (list: Policy[]) => list.map((p) => p.id);

assert.deepEqual(ids(filterPolicies(policies, premiumAbove(250))), [
  "POL-0003",
  "POL-0004",
]);
assert.deepEqual(
  ids(filterPolicies(policies, premiumAbove(250), startedAfter("2026-12-06"))),
  ["POL-0004"],
);
assert.deepEqual(ids(member3Policies), ["POL-0003", "POL-0004"]);
assert.deepEqual(ids(filterPolicies(policies)), [
  "POL-0001",
  "POL-0002",
  "POL-0003",
  "POL-0004",
]);

console.log("Lab 5 passed");
