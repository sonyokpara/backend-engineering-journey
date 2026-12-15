import assert from "node:assert/strict";

const CLAIM_STATUS = {
  APPROVED: "approved",
  SUBMITTED: "submitted",
  REJECTED: "rejected",
  PAID: "paid",
} as const;

type ClaimStatus = (typeof CLAIM_STATUS)[keyof typeof CLAIM_STATUS];

const member = {
  id: "MEM-001",
  firstName: "Janet",
  lastName: "Konadu",
  dateOfBirth: "2000-02-15",
};

type Member = typeof member;
type MemberKeys = keyof Member;

function buildPolicy(memberId: string, premium: number) {
  return {
    id: crypto.randomUUID(),
    memberId,
    premium,
    status: "active" as const,
  };
}

type BuiltPolicyParams = Parameters<typeof buildPolicy>;
type BuiltPolicyReturnType = ReturnType<typeof buildPolicy>;

const loadPlan = async () => ({
  id: "PLN-001",
  name: "Gold",
  monthlyPremium: 450,
});
type LoadPlanPromise = Awaited<ReturnType<typeof loadPlan>>;

const config = { port: 3000, dbHost: "localhost" } satisfies Record<
  "port" | "dbHost",
  number | string
>;
config.port.toFixed(0);

type OpenClaimStatus = Exclude<ClaimStatus, "paid">;
const open: OpenClaimStatus = "submitted";

if (false) {
  //@ts-expect-error TS2322: paid is not an open claim status
  const closed: OpenClaimStatus = "paid";
}

assert.equal(CLAIM_STATUS.APPROVED, "approved");
assert.equal(CLAIM_STATUS.SUBMITTED, "submitted");
assert.equal(CLAIM_STATUS.PAID, "paid");
assert.equal(CLAIM_STATUS.REJECTED, "rejected");
assert.equal(buildPolicy("MEM-001", 350).status, "active");
assert.deepEqual(await loadPlan(), {
  id: "PLN-001",
  name: "Gold",
  monthlyPremium: 450,
});

console.log("Lab 12 passed");
