import assert from "node:assert/strict";

type ClaimEvent =
  | { type: "submitted"; amount: number; claimId: string }
  | { type: "approved"; approvedAmount: number; claimId: string }
  | { type: "rejected"; reason: string; claimId: string }
  | { type: "paid"; paidOn: string; claimId: string };

const claims: ClaimEvent[] = [
  { type: "submitted", amount: 200, claimId: "CLM-01" },
  { type: "approved", approvedAmount: 200, claimId: "CLM-01" },
  { type: "paid", paidOn: "2026-12-05", claimId: "CLM-01" },
  { type: "rejected", reason: "policy exclusion", claimId: "CLM-02" },
];

const describeEvent = (event: ClaimEvent): string => {
  switch (event.type) {
    case "approved":
      return `Claim ${event.claimId} approved, amount approved: ${event.approvedAmount}`;
    case "rejected":
      return `Claim ${event.claimId} rejected, reason: ${event.reason}`;
    case "submitted":
      return `Claim ${event.claimId} submitted, amount: ${event.amount}`;
    case "paid":
      return `Claim ${event.claimId} paid, paid on: ${event.paidOn}`;
    default: {
      const unhandled: never = event;
      throw new Error(`Unhandled event: ${JSON.stringify(unhandled)}`);
    }
  }
};

const event: unknown = JSON.parse(
  '{"type": "approved", "claimId": "C1", "approvedAmount": 400}',
);

const CLAIM_TYPES = ["submitted", "approved", "rejected", "paid"];

const isClaimEvent = (value: unknown): boolean =>
  typeof value === "object" &&
  value !== null &&
  "type" in value &&
  typeof value.type === "string" &&
  CLAIM_TYPES.includes(value.type) &&
  "claimId" in value &&
  typeof value.claimId === "string";

// describe event asserts
assert.equal(
  describeEvent({ type: "submitted", amount: 200, claimId: "CLM-01" }),
  "Claim CLM-01 submitted, amount: 200",
);
assert.equal(
  describeEvent({ type: "approved", approvedAmount: 200, claimId: "CLM-01" }),
  "Claim CLM-01 approved, amount approved: 200",
);
assert.equal(
  describeEvent({
    type: "rejected",
    reason: "policy exclusion",
    claimId: "CLM-02",
  }),
  "Claim CLM-02 rejected, reason: policy exclusion",
);
assert.equal(
  describeEvent({ type: "paid", paidOn: "2026-12-05", claimId: "CLM-01" }),
  "Claim CLM-01 paid, paid on: 2026-12-05",
);

// claim events asserts
assert.equal(isClaimEvent(event), true);
assert.equal(claims.every(isClaimEvent), true);
assert.equal(isClaimEvent(null), false);
assert.equal(isClaimEvent("hello"), false);
assert.equal(isClaimEvent({ type: "banana", claimId: "C1" }), false);
assert.equal(isClaimEvent({ type: "approved" }), false);

console.log("Lab 7 passed");
