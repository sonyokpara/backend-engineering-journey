import assert from "node:assert/strict";

abstract class Claim {
  constructor(
    public readonly id: string,
    protected readonly amount: number,
  ) {}

  abstract payable(): number;

  describe(): string {
    return `Claim ${this.id}: pays GHS ${this.payable().toFixed(2)}`;
  }
}

class OutpatientClaim extends Claim {
  payable(): number {
    return Math.max(0, this.amount * 0.8 - 20);
  }
}

class InpatientClaim extends Claim {
  constructor(
    id: string,
    amount: number,
    private readonly cap: number,
  ) {
    super(id, amount);
  }

  payable(): number {
    return Math.min(this.amount * 0.9, this.cap);
  }

  override describe(): string {
    return `${super.describe()} (cap GHS ${this.cap.toFixed(2)})`;
  }
}

const createClaim = (
  kind: "inpatient" | "outpatient",
  id: string,
  amount: number,
): Claim => {
  switch (kind) {
    case "inpatient":
      return new InpatientClaim(id, amount, 2400);
    case "outpatient":
      return new OutpatientClaim(id, amount);
  }
};

const claims: Claim[] = [
  createClaim("inpatient", "C1", 1_500),
  createClaim("inpatient", "C2", 3000),
  createClaim("outpatient", "C3", 500),
  createClaim("outpatient", "C4", 300),
];

const total = claims.reduce((sum, c) => sum + c.payable(), 0);

if (false) {
  //@ts-expect-error TS2511: cannot instantiate an abstract class
  const claim = new Claim();
}

if (false) {
  const claim = new InpatientClaim("C1", 250, 2400);
  //@ts-expect-error TS2445: amount is only accessible within InPatientClaim
  claim.amount;
}

assert.equal(claims[0]?.payable(), 1350);
assert.equal(claims[1]?.payable(), 2400); // cap edge case
assert.equal(claims[2]?.payable(), 380);
assert.equal(claims[3]?.payable(), 220);
assert.equal(createClaim("outpatient", "C5", 20).payable(), 0); // copay edge case
assert.equal(total, 4350);
assert.equal(
  claims[0].describe(),
  "Claim C1: pays GHS 1350.00 (cap GHS 2400.00)",
);
console.log("Lab 11 passed");
