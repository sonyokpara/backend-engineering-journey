import assert from "node:assert/strict";

type Policy = { id: string; memberId: string; premium: number };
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

const janet: Member = {
  id: "MEM-001",
  firstName: "Janet",
  lastName: "Konadu",
  dateOfBirth: "2000-02-15",
};
const kofi: Member = {
  id: "MEM-002",
  firstName: "Kofi",
  lastName: "Boye",
  dateOfBirth: "1996-08-25",
};
const felicia: Member = {
  id: "MEM-003",
  firstName: "Felicia",
  lastName: "Adwoa",
  dateOfBirth: "1999-04-10",
};

const jPol: Policy = {
  id: "POL-0001",
  memberId: "MEM-001",
  premium: 200,
};
const kPol: Policy = {
  id: "POL-0002",
  memberId: "MEM-002",
  premium: 2040,
};
const fPol: Policy = {
  id: "POL-0003",
  memberId: "MEM-003",
  premium: 1500,
};

const membersRepo = new InMemoryRepository<Member>();
const policiesRepo = new InMemoryRepository<Policy>();

// members
membersRepo.create(janet);
membersRepo.create(kofi);
membersRepo.create(felicia);

// policies
policiesRepo.create(jPol);
policiesRepo.create(kPol);
policiesRepo.create(fPol);

if (false) {
  //@ts-expect-error TS2345: a policy is not a member
  membersRepo.create(jPol);
}

// membersRepo.#items → syntax error: #private fields can't be written outside their class

assert.equal(membersRepo.findAll().length, 3);
assert.equal(membersRepo.findById("MEM-001")?.firstName, "Janet");
assert.equal(membersRepo.findById("MEM-099"), undefined);
assert.equal(membersRepo.remove("MEM-003"), true);
assert.equal(membersRepo.remove("MEM-003"), false);
assert.equal(membersRepo.findAll().length, 2);
assert.throws(() => membersRepo.create(janet), /already exists/);

console.log("Lab 10 passed");
