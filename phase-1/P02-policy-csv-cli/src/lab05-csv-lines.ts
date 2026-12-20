import assert from "node:assert/strict";
import { err } from "./lib/result.js";
import path from "node:path";
import { readFile } from "node:fs/promises";

type Line = { lineNo: number; text: string };

function splitLines(text: string): Line[] {
  const clean = text.startsWith("\uFEFF") ? text.slice(1) : text;
  return clean
    .split(/\r?\n/)
    .map((t, i) => ({ lineNo: i + 1, text: t }))
    .filter((l) => l.text.trim() !== "");
}

assert.deepEqual(splitLines("a,b\r\n1,2\r\n"), [
  { lineNo: 1, text: "a,b" },
  { lineNo: 2, text: "1,2" },
]);
assert.deepEqual(
  splitLines("\uFEFFa\n\n b \n").map((l) => l.lineNo),
  [1, 3],
);

function parseHeader(line: string): string[] {
  const names = line.split(",").map((name) => name.trim().toLowerCase());
  const dupes = names.filter((n, i) => names.indexOf(n) !== i);
  if (dupes.length > 0) throw new Error(`Duplicate column: ${dupes[0]}`);
  return names;
}

assert.deepEqual(parseHeader(" Policy_ID,Plan"), ["policy_id", "plan"]);
assert.throws(() => parseHeader("a,b,a"), /Duplicate column: a/);

type RawRecord = Record<string, string>;

function naiveRecords(lines: Line[]): RawRecord[] {
  const [head, ...rest] = lines;

  if (head === undefined) return [];

  const header = parseHeader(head.text);

  return rest.map((l) => {
    const cells = l.text.split(",");
    const rec: RawRecord = {};
    header.forEach((name, i) => (rec[name] = cells[i] ?? ""));
    return rec;
  });
}

const sample = path.join(import.meta.dirname, "..", "data", "policies.csv");
const lines = splitLines(await readFile(sample, "utf8"));

assert.equal(lines.length, 11); // header + 10 data rows (blank line 9 dropped)
assert.equal(lines.at(-1)?.lineNo, 12); // the last row is still 12
const recs = naiveRecords(lines);
assert.equal(recs[0]?.["member_name"], "Janet Konadu");

const row3 = lines[3]?.text ?? "";
assert.equal(row3.split(",").length, 8);
assert.equal(recs[2]?.["member_name"], '"Mensah');

console.log("Lab 5 passed");
