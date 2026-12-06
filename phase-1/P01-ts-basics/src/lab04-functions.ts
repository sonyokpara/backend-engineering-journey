import assert from "node:assert/strict";

type Member = {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone?: string;
};

/** Applies age and smoker loadings, adds riders, rounds to 2 decimals */
const calculatePremium = (
  base: number,
  age: number,
  smoker = false,
  ...riderCosts: number[]
): number => {
  let premium = base;

  if (age > 50) premium *= 1.2;
  if (smoker) premium *= 1.15;

  return (
    Math.round((premium + riderCosts.reduce((a, b) => a + b, 0)) * 100) / 100
  );
};

/** Returns a currency formatted amount
 * @param amount - The amount to be formatted
 * @param currency - The currency; default 'GHS'
 */
const formatAmount = (amount: number, currency = "GHS") =>
  `${currency} ${amount.toFixed(2)}`;

/** Returns a description of the member */
const describeMember = (member: Member, includePhone?: boolean): string => {
  if (includePhone) {
    return `${member.firstName} ${member.lastName}, born ${member.dateOfBirth}, phone ${member.phone ?? "not on file"}`;
  }
  return `${member.firstName} ${member.lastName}, born ${member.dateOfBirth}`;
};

if (false) {
  //@ts-expect-error TS2345: a string is not assignable to a number parameter
  calculatePremium(280, "55");
}

// premium asserts
assert.equal(calculatePremium(200, 30), 200);
assert.equal(calculatePremium(200, 55), 240);
assert.equal(calculatePremium(200, 30, true), 230);
assert.equal(calculatePremium(200, 55, true), 276);
assert.equal(calculatePremium(200, 30, false, 25, 15), 240);
assert.equal(calculatePremium(333.33, 30, true), 383.33);
assert.equal(calculatePremium(200, 50), 200);

// format asserts
assert.equal(formatAmount(250), "GHS 250.00");
assert.equal(formatAmount(99.5, "USD"), "USD 99.50");

// describe member asserts
let kofi: Member = {
  id: "M01",
  firstName: "Kofi",
  lastName: "Boye",
  dateOfBirth: "1996-08-25",
};

assert.equal(describeMember(kofi), "Kofi Boye, born 1996-08-25");

kofi = { ...kofi, phone: "020345678" };

assert.equal(
  describeMember(kofi, true),
  "Kofi Boye, born 1996-08-25, phone 020345678",
);

const janet: Member = {
  id: "M02",
  firstName: "Janet",
  lastName: "Konadu",
  dateOfBirth: "2000-02-15",
};

assert.equal(
  describeMember(janet, true),
  "Janet Konadu, born 2000-02-15, phone not on file",
);

console.log("Lab 4 passed");
