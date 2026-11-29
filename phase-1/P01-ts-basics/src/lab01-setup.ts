import assert from "node:assert/strict";

const memberName = "Ama Lucy";
const monthlyPremium = 250;

/** Builds a sentence describing the member's monthly premium in GHS */
const premiumMessage = (memberName: string, premium: number) =>
  `Member ${memberName} paid a premium of GHS ${premium.toFixed(2)}`;

if (false) {
  //@ts-expect-error
  monthlyPremium.toUpperCase();

  //@ts-expect-error
  const wrongPremium: number = "250";

  //@ts-expect-error
  console.log(memberNaem);
}

assert.equal(
  premiumMessage("Ama Lucy", 250),
  "Member Ama Lucy paid a premium of GHS 250.00",
);
console.log("Lab 1 passed");
// compile time vs runtime

// compile time: when tsc checks types and transpiles TS -> JS. Then all type annotations are erased; they don't exist in the emitted JS

// runtime: when the emitted JS actually executes (e.g. in Node.js). Types are gone, so unexpected data (API responses, user input) must be validated with runtime checks
