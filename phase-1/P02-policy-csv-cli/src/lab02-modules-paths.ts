import assert from "node:assert/strict";
import { ok, err, type Result } from "./lib/result.js";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { existsSync } from "node:fs";

console.log("filename:", import.meta.filename);
console.log("dirname:", import.meta.dirname);
console.log("cwd:", process.cwd());

const samplePath = path.join(import.meta.dirname, "..", "data", "policies.csv");
const projectRoot = path.join(import.meta.dirname, "..");

const resolveUserPath = (file: string, cwd: string): Result<string> => {
  if (file.trim() === "") return err("File path is empty");
  return ok(path.resolve(cwd, file));
};

assert.equal(fileURLToPath(import.meta.url), import.meta.filename);
assert.equal(path.basename(import.meta.dirname), "src");
assert.ok(path.isAbsolute(samplePath));
assert.ok(existsSync(samplePath));
assert.equal(path.basename("data/policies.csv"), "policies.csv");
assert.equal(path.extname("data/policies.csv"), ".csv");
assert.equal(path.basename("data/policies.csv", ".csv"), "policies");
assert.equal(
  path.posix.join("data", "..", "data", "policies.csv"),
  "data/policies.csv",
);
assert.deepEqual(resolveUserPath("data/policies.csv", projectRoot), {
  ok: true,
  value: samplePath,
});
assert.deepEqual(resolveUserPath(" ", projectRoot), {
  ok: false,
  error: "File path is empty",
});
console.log("Lab 2 passed");
