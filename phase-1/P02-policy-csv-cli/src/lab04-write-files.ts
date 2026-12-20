import assert from "node:assert/strict";
import {
  rm,
  writeFile,
  appendFile,
  readFile,
  mkdir,
  readdir,
} from "node:fs/promises";
import path from "node:path";

const outDir = path.join(import.meta.dirname, "..", "out", "lab04");

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await mkdir(outDir, { recursive: true });

type Summary = {
  file: string;
  rows: number;
  totalPesewas: number;
  createdAt: string;
};

const summary: Summary = {
  file: "policies.csv",
  rows: 10,
  totalPesewas: 131150,
  createdAt: "2026-12-18T09:00:00.000Z",
};

const jsonPath = path.join(outDir, "summary.json");
await writeFile(jsonPath, JSON.stringify(summary, null, 2) + "\n", "utf8");

const back: unknown = JSON.parse(await readFile(jsonPath, "utf8"));
assert.deepEqual(back, summary);

const logPath = path.join(outDir, "run.log");
for (const line of ["start", "read 10 rows", "done"]) {
  await appendFile(logPath, line + "\n", "utf8");
}

assert.equal(await readFile(logPath, "utf8"), "start\nread 10 rows\ndone\n");
await assert.rejects(writeFile(jsonPath, "{}", { flag: "wx" }), {
  code: "EEXIST",
});
assert.deepEqual(JSON.parse(await readFile(jsonPath, "utf8")), summary);
assert.deepEqual((await readdir(outDir)).sort(), ["run.log", "summary.json"]);

console.log("Lab 4 passed");
