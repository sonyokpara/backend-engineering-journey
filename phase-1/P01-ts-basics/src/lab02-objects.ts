import assert from "node:assert/strict";

export type Member = {
  readonly id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone?: string;
};

export type Plan = {
  readonly id: string;
  name: string;
  monthlyPremium: number;
};

export type Policy = {
  readonly id: string;
  memberId: string;
  planId: string;
  startDate: string;
  premium: number;
};

export const members: Member[] = [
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

export const policies: Policy[] = [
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

/**Joins the member's first and last names */
const fullName = (member: Member) => `${member.firstName} ${member.lastName}`;

// @ts-expect-error TS2741: lastName is missing
const member1: Member = {
  id: "MEM-005",
  firstName: "Ama",
  dateOfBirth: "1992-03-15",
};

const member2: Member = {
  id: "MEM-002",
  firstName: "Kwasi",
  lastName: "Badu",
  dateOfBirth: "2000-03-20",
  phone: "0502121001",
  //@ts-expect-error: TS2353
  age: 26,
};

const member = members[0];

assert.ok(member);
assert.equal(fullName(member), "Janet Konadu");

console.log("Lab 2 passed");
