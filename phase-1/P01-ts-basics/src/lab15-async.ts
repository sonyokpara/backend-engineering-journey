import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

type Member = {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
};
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

function isMember(value: unknown): value is Member {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "firstName" in value &&
    typeof value.firstName === "string" &&
    "lastName" in value &&
    typeof value.lastName === "string" &&
    "dateOfBirth" in value &&
    typeof value.dateOfBirth === "string"
  );
}

class NotFoundError extends Error {
  constructor(
    public readonly resource: string,
    public readonly id: string,
  ) {
    super(`${resource} ${id} not found`); // sets .message
    this.name = "NotFoundError"; // shows in stack traces and logs
  }
}

class ValidationError extends Error {
  constructor(
    public readonly field: string,
    message: string,
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

const validateMember = (input: unknown): Result<Member, ValidationError[]> => {
  if (typeof input !== "object" || input === null) {
    return {
      ok: false,
      error: [new ValidationError("input", "Member must be an object")],
    };
  }

  const errors: ValidationError[] = [];

  if (
    !("firstName" in input) ||
    typeof input.firstName !== "string" ||
    input.firstName.trim() === ""
  ) {
    errors.push(new ValidationError("firstName", "firstName is required"));
  }

  if (
    !("lastName" in input) ||
    typeof input.lastName !== "string" ||
    input.lastName.trim() === ""
  ) {
    errors.push(new ValidationError("lastName", "lastName is required"));
  }

  if (
    !("id" in input) ||
    typeof input.id !== "string" ||
    input.id.trim() === ""
  ) {
    errors.push(new ValidationError("id", "id is required"));
  }

  if (
    !("dateOfBirth" in input) ||
    typeof input.dateOfBirth !== "string" ||
    input.dateOfBirth.trim() === ""
  ) {
    errors.push(new ValidationError("dateOfBirth", "dateOfBirth is required"));
  } else if (
    !(
      /^\d{4}-\d{2}-\d{2}$/.test(input.dateOfBirth) &&
      !Number.isNaN(Date.parse(input.dateOfBirth))
    )
  ) {
    errors.push(
      new ValidationError(
        "dateOfBirth",
        "dateOfBirth must be a valid YYYY-MM-DD date",
      ),
    );
  }

  if (errors.length === 0 && isMember(input)) return { ok: true, value: input };
  return { ok: false, error: errors };
};

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

const db = new Map<string, Member>([
  [
    "MEM-001",
    {
      id: "MEM-001",
      firstName: "Janet",
      lastName: "Konadu",
      dateOfBirth: "1990-04-12",
    },
  ],
  [
    "MEM-002",
    {
      id: "MEM-002",
      firstName: "Kofi",
      lastName: "Boye",
      dateOfBirth: "1980-12-12",
    },
  ],
  [
    "MEM-003",
    {
      id: "MEM-003",
      firstName: "Felicia",
      lastName: "Adwoa",
      dateOfBirth: "2000-11-01",
    },
  ],
  [
    "MEM-004",
    {
      id: "MEM-004",
      firstName: "Yaw",
      lastName: "Mensah",
      dateOfBirth: "1985-06-30",
    },
  ],
  [
    "MEM-005",
    {
      id: "MEM-005",
      firstName: "Esi",
      lastName: "Owusu",
      dateOfBirth: "1995-09-09",
    },
  ],
]);

const fetchMember = async (id: string): Promise<Member> => {
  await sleep(200); // pretend the database takes 200ms
  const member = db.get(id); // db = a Map of 5 members

  if (!member) throw new NotFoundError("Member", id);
  return member;
};

// sequential vs Promise.all
const ids = ["MEM-001", "MEM-002", "MEM-003", "MEM-004", "MEM-005"];

// one by one: each await waits for the previous one to finish
let start = performance.now();
const one: Member[] = [];

for (const id of ids) one.push(await fetchMember(id));
const sequentialMs = performance.now() - start;

// All at once: start all 5, then wait for them all together
start = performance.now();
const all = await Promise.all(ids.map((id) => fetchMember(id)));
const parallelMs = performance.now() - start;

console.log(
  `sequential ${Math.round(sequentialMs)} ms, parallel ${Math.round(parallelMs)} ms`,
);

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;

  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timed out after ${ms} ms`)), ms);
  });

  try {
    return await Promise.race([promise, timeout]); // the real work vs the clock
  } finally {
    clearTimeout(timer); // stops the clock so Node doesn't freeze
  }
}

// Promise.allSettled: waits for every promise and report each one's outcome
const settled = await Promise.allSettled(
  ["MEM-001", "MEM-999", "MEM-002", "NOPE"].map((id) => fetchMember(id)),
);

const succeeded = settled.filter((r) => r.status === "fulfilled").length; // 2
const failed = settled.filter((r) => r.status === "rejected").length; // 2

const text = await readFile(
  new URL("../data/members.json", import.meta.url),
  "utf8",
);
const raw: unknown = JSON.parse(text);
assert.ok(Array.isArray(raw)); // an assertion function, raw is now an array
const entries: unknown[] = raw; // treat each entry as unknown (no as needed)

const results = entries.map((e) => validateMember(e));
const validCount = results.filter((r) => r.ok).length; // 4

// asserts
assert.ok(parallelMs < sequentialMs);
assert.equal(all.length, 5);
await assert.rejects(fetchMember("nope"), NotFoundError);
await assert.rejects(withTimeout(fetchMember("MEM-001"), 50), /Timed out/);
assert.equal(
  (await withTimeout(fetchMember("MEM-001"), 1000)).firstName,
  "Janet",
);
assert.equal(succeeded, 2);
assert.equal(failed, 2);
assert.equal(validCount, 4);

console.log("Lab 15 passed");
