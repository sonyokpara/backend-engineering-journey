import assert from "node:assert/strict";

type Member = { id: string; firstName: string; lastName: string };
type PolicyStatus = "active" | "cancelled" | "lapsed";
type Policy = {
  id: string;
  memberId: string;
  premium: number;
  status: PolicyStatus;
};
const first = <T>(items: readonly T[]): T | undefined => items[0];

const findById = <T extends { id: string }>(
  items: readonly T[],
  id: string,
): T | undefined => items.find((item) => item.id === id);

const groupBy = <T, K extends string>(
  items: readonly T[],
  keyOf: (item: T) => K,
): Partial<Record<K, T[]>> => {
  const groups: Partial<Record<K, T[]>> = {};

  for (const item of items) {
    const key = keyOf(item);
    (groups[key] ??= []).push(item);
  }
  return groups;
};

const sortBy = <T, K extends keyof T>(items: readonly T[], key: K): T[] =>
  [...items].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));

const members: Member[] = [
  { id: "MEM-001", firstName: "Janet", lastName: "Konadu" },
  { id: "MEM-002", firstName: "Kofi", lastName: "Boye" },
  { id: "MEM-003", firstName: "Felicia", lastName: "Adwoa" },
];

const policies: Policy[] = [
  { id: "POL-1", memberId: "MEM-001", premium: 300, status: "active" },
  { id: "POL-2", memberId: "MEM-002", premium: 150, status: "lapsed" },
  { id: "POL-3", memberId: "MEM-003", premium: 250, status: "active" },
];

type ApiResponse<T> = { data: T | null; error: string | null };
const ok = <T>(data: T): ApiResponse<T> => ({ data, error: null });
const kofi = findById(members, "MEM-002");

if (false) {
  //@ts-expect-error TS2322: numbers have no id
  findById([1, 2, 3], "1");

  //@ts-expect-error TS2345: age is not a key of Member
  sortBy(members, "age");
}

const byStatus = groupBy(policies, (p) => p.status);

// asserts
assert.equal(first(members)?.firstName, "Janet");
assert.equal(first([]), undefined);
assert.equal(findById(members, "MEM-002")?.firstName, "Kofi");
assert.equal(findById(policies, "POL-9"), undefined);
assert.equal(byStatus.active?.length, 2);
assert.equal(byStatus.lapsed?.length, 1);
assert.equal(byStatus.cancelled?.length, undefined);
assert.deepEqual(
  sortBy(policies, "premium").map((p) => p.id),
  ["POL-2", "POL-3", "POL-1"],
);
assert.deepEqual(
  sortBy(members, "lastName").map((m) => m.lastName),
  ["Adwoa", "Boye", "Konadu"],
);
assert.deepEqual(
  policies.map((p) => p.id),
  ["POL-1", "POL-2", "POL-3"],
);
assert.deepEqual(ok(kofi), { data: kofi, error: null });

console.log("Lab 13 passed");
