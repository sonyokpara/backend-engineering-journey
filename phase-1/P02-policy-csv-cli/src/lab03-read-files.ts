import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { ok, err, type Result } from "./lib/result.js";

const root = path.join(import.meta.dirname, "..");
const sample = path.join(root, "data", "policies.csv");

const text = await readFile(sample, "utf8");
console.log(`read ${text.length} characters`);

const info = await stat(sample);
assert.ok(info.isFile());
assert.ok(info.size > 0);

function isErrnoException(e: unknown): e is NodeJS.ErrnoException {
  return e instanceof Error && "code" in e;
}

async function readTextFile(file: string): Promise<Result<string>> {
  try {
    return ok(await readFile(file, "utf8"));
  } catch (e) {
    if (!isErrnoException(e)) throw e;
    switch (e.code) {
      case "ENOENT":
        return err(`File not found: ${file}`);
      case "EISDIR":
        return err(`${file} is a folder, not a file`);
      case "EACCES":
      case "EPERM":
        return err(`No permission to read ${file}`);
      default:
        throw e;
    }
  }
}

const good = await readTextFile(sample);
assert.ok(good.ok);
assert.ok(good.value.includes("policy_id,member_name"));

assert.deepEqual(await readTextFile("nope.csv"), {
  ok: false,
  error: "File not found: nope.csv",
});

const folder = path.join(root, "data");
assert.deepEqual(await readTextFile(folder), {
  ok: false,
  error: `${folder} is a folder, not a file`,
});
await assert.rejects(readFile("nope.csv", "utf8"), { code: "ENOENT" });

console.log("Lab 3 passed");
