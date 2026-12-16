import assert from "node:assert/strict";

type Member = {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
};

interface Repository<T extends { id: string }> {
  findAll(): T[];
  findById(id: string): T | undefined;
  create(item: T): T;
  remove(id: string): boolean;
}

class InMemoryRepository<T extends { id: string }> implements Repository<T> {
  #items = new Map<string, T>();

  findAll(): T[] {
    return [...this.#items.values()];
  }

  findById(id: string): T | undefined {
    return this.#items.get(id);
  }

  create(item: T): T {
    if (this.#items.has(item.id)) {
      throw new Error(`Item ${item.id} already exists`);
    }
    this.#items.set(item.id, item);
    return item;
  }

  remove(id: string): boolean {
    return this.#items.delete(id);
  }
}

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

function assertIsMember(value: unknown): asserts value is Member {
  if (!isMember(value)) throw new Error("Not a valid member");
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

function getMemberOrThrow(
  repo: InMemoryRepository<Member>,
  id: string,
): Member {
  const member = repo.findById(id);
  if (!member) throw new NotFoundError("Member", id);
  return member;
}

type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

function validateMember(input: unknown): Result<Member, ValidationError[]> {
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
        "Date of birth must be a valid YYYY-MM-DD date",
      ),
    );
  }

  if (errors.length === 0 && isMember(input)) return { ok: true, value: input };
  return { ok: false, error: errors };
}

const membersRepo = new InMemoryRepository<Member>();
membersRepo.create({
  id: "MEM-001",
  firstName: "Janet",
  lastName: "Konadu",
  dateOfBirth: "1990-04-12",
});
membersRepo.create({
  id: "MEM-002",
  firstName: "Kofi",
  lastName: "Boye",
  dateOfBirth: "1980-12-12",
});
membersRepo.create({
  id: "MEM-003",
  firstName: "Felicia",
  lastName: "Adwoa",
  dateOfBirth: "2000-11-01",
});

const data: unknown = JSON.parse(
  '{"id": "MEM-01", "firstName": "Ama", "lastName": "Konadu", "dateOfBirth": "1999-02-15"}',
);

// Type predicate: check, then use inside the if
if (isMember(data)) {
  assert.equal(data.firstName, "Ama"); // data is a Member inside this block
}

// Assertion function: demand it, then use with no if
assertIsMember(data);
assert.equal(data.lastName, "Konadu"); // data is a Member from here on

try {
  getMemberOrThrow(membersRepo, "MEM-999");
} catch (err) {
  if (err instanceof NotFoundError) {
    console.log(`404: ${err.message}`); // err is NotFoundError here, so .id and .resource exist
  } else {
    throw err;
  }
}

// When to use which:
// - Repository lookup finds nothing → return undefined: "not found" is normal, the caller decides.
// - Invalid HTTP request body → return a Result: it's the user's mistake, so report all problems at once.
// - Database is down → throw a custom error: unexpected, so stop and let a central handler send a 500.

const validData = membersRepo.findById("MEM-001");
const result = validateMember({ id: "MEM-002" });
const notObject = validateMember("hello");
const badDate = validateMember({
  id: "MEM-4",
  firstName: "Ama",
  lastName: "Mensah",
  dateOfBirth: "not-a-date",
});

assert.equal(isMember(validData), true);
assert.equal(isMember({ id: "MEM-001" }), false);
assert.equal(isMember(null), false);
assert.throws(() => assertIsMember({}), /Not a valid member/);
assert.throws(() => getMemberOrThrow(membersRepo, "MEM-999"), NotFoundError);
assert.equal(getMemberOrThrow(membersRepo, "MEM-001").firstName, "Janet");
assert.equal(validateMember(validData).ok, true);
assert.equal(result.ok, false);

if (!result.ok) {
  assert.deepEqual(
    result.error.map((e) => e.field),
    ["firstName", "lastName", "dateOfBirth"],
  );
}

assert.equal(notObject.ok, false);
if (!notObject.ok) {
  assert.deepEqual(
    notObject.error.map((e) => e.field),
    ["input"],
  );
}

assert.equal(badDate.ok, false);
if (!badDate.ok)
  assert.deepEqual(
    badDate.error.map((e) => e.field),
    ["dateOfBirth"],
  );

console.log("Lab 14 passed");
