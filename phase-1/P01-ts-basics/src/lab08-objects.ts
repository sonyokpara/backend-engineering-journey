import assert from "node:assert/strict";

interface Person {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: "M" | "F";
}

interface Member extends Person {
  id: string;
  phone?: string;
}

type CreateMemberInput = Omit<Member, "id">;
type UpdateMemberInput = Partial<CreateMemberInput>;
type MemberSummary = Pick<Member, "id" | "firstName" | "lastName">;

const createMember = (input: CreateMemberInput, id: string): Member => ({
  ...input,
  id,
});

const updateMember = (member: Member, changes: UpdateMemberInput): Member => ({
  ...member,
  ...changes,
});

const toSummary = (m: Member): MemberSummary => {
  const { id, firstName, lastName } = m;
  return { id, firstName, lastName };
};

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
    id: "POL-0001",
    memberId: "MEM-001",
    planId: "PLN-001",
    premium: 1040,
    startDate: "2026-12-01",
    status: "active",
  },
  {
    id: "POL-0002",
    memberId: "MEM-002",
    planId: "PLN-002",
    premium: 2040,
    startDate: "2026-12-10",
    status: "active",
  },
  {
    id: "POL-0003",
    memberId: "MEM-003",
    planId: "PLN-003",
    premium: 1500,
    startDate: "2026-11-15",
    status: "lapsed",
  },
];

const countByStatus = (policies: Policy[]): Record<PolicyStatus, number> => {
  const counter: Record<PolicyStatus, number> = {
    active: 0,
    lapsed: 0,
    cancelled: 0,
  };

  for (const p of policies) {
    counter[p.status]++;
  }
  return counter;
};

const kofi: Member = {
  id: "MEM-001",
  firstName: "Kofi",
  lastName: "Boateng",
  dateOfBirth: "1992-11-02",
  gender: "M",
};

if (false) {
  // @ts-expect-error TS2353: 'id' does not exist in type UpdateMemberInput
  updateMember(kofi, { id: "MEM-001" });
}

assert.deepEqual(
  createMember(
    {
      firstName: "Ama",
      lastName: "Mensah",
      gender: "F",
      dateOfBirth: "1992-03-15",
    },
    "MEM-010",
  ),
  {
    id: "MEM-010",
    firstName: "Ama",
    lastName: "Mensah",
    gender: "F",
    dateOfBirth: "1992-03-15",
  },
);

assert.equal(updateMember(kofi, { phone: "0244000000" }).phone, "0244000000");
assert.equal(kofi.phone, undefined);
assert.equal(updateMember(kofi, { lastName: "Mensah" }).firstName, "Kofi");
assert.deepEqual(toSummary(kofi), {
  id: "MEM-001",
  firstName: "Kofi",
  lastName: "Boateng",
});

assert.deepEqual(countByStatus(policies), {
  active: 2,
  lapsed: 1,
  cancelled: 0,
});

console.log("Lab 8 passed");
