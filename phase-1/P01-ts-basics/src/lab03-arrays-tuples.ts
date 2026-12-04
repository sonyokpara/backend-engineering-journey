import assert from "node:assert/strict";

type Member = {
  readonly id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone?: string;
};

type Policy = {
  readonly id: string;
  memberId: string;
  planId: string;
  startDate: string;
  premium: number;
};

const members: Member[] = [
  {
    id: "MEM-001",
    firstName: "Janet",
    lastName: "Konadu",
    dateOfBirth: "2000-02-15",
  },
  {
    id: "MEM-002",
    firstName: "Kofi",
    lastName: "Boye",
    dateOfBirth: "1996-08-25",
    phone: "0555227666",
  },
  {
    id: "MEM-003",
    firstName: "Felicia",
    lastName: "Adwoa",
    dateOfBirth: "1999-04-10",
    phone: "0203123456",
  },
];

const policies: Policy[] = [
  {
    id: "POL-0001",
    memberId: "MEM-001",
    planId: "PLN-001",
    premium: 1040,
    startDate: "2026-12-01",
  },
  {
    id: "POL-0002",
    memberId: "MEM-002",
    planId: "PLN-002",
    premium: 2040,
    startDate: "2026-12-10",
  },
  {
    id: "POL-0003",
    memberId: "MEM-003",
    planId: "PLN-003",
    premium: 1500,
    startDate: "2026-11-15",
  },
];

const totalPremium = (policies: Policy[]) =>
  policies.reduce((total, { premium }) => total + premium, 0);

const averagePremium = (policies: Policy[]) =>
  Math.round(totalPremium(policies) / policies.length);

type ClaimLine = [serviceCode: string, amount: number];

const claims: ClaimLine[] = [
  ["LAB-FBC", 350],
  ["CONSULT", 50],
  ["XRAY-CHEST", 120],
  ["MRI-BRAIN", 3500],
  ["ECHO", 200],
];

const claimTotal = (lines: ClaimLine[]) =>
  lines.reduce((total, [, amount]) => total + amount, 0);

const membersMap = new Map<string, Member>();

for (const m of members) {
  membersMap.set(m.id, m);
}

const p = policies[10];
assert.equal(p, undefined);

const getMember = (id: string) => membersMap.get(id);

assert.deepEqual(getMember("MEM-001"), {
  id: "MEM-001",
  firstName: "Janet",
  lastName: "Konadu",
  dateOfBirth: "2000-02-15",
});

assert.equal(getMember("MEM-999"), undefined);

assert.equal(totalPremium(policies), 4580);
assert.equal(averagePremium(policies), 1527);
assert.equal(claimTotal(claims), 4220);

console.log("Lab 3 passed");
