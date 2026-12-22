import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ok, err, type Result } from "./lib/result.js";
import { parseCsv } from "./lib/csv.js";

function parseCsvLine(line: string): Result<string[]> {
  const cells: string[] = []; // finished fields
  let cell = ""; // the field being currently built
  let insideQuotes = false; // the light switch: starts OFF

  for (let i = 0; i < line.length; i++) {
    const ch = line[i]; // the character we're looking at

    if (ch === '"') {
      if (insideQuotes && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (ch === "," && !insideQuotes) {
      // A comma with switch off: the field is finished
      cells.push(cell);
      cell = "";
    } else {
      // Any other character (including when the switch in ON)
      cell += ch;
    }
  }

  // End of line
  if (insideQuotes) return err("Unclosed quote");
  cells.push(cell);

  return ok(cells);
}

// Test 1: simple fields
assert.deepEqual(parseCsvLine("a,b,c"), { ok: true, value: ["a", "b", "c"] });

// Test 2: empty fields, including one at the end
assert.deepEqual(parseCsvLine("a,,c,"), {
  ok: true,
  value: ["a", "", "c", ""],
});

// Test 3: a comma inside quotes (the Lab 5 bug)
assert.deepEqual(parseCsvLine('POL-3,"Mensah, Yaw",Bronze'), {
  ok: true,
  value: ["POL-3", "Mensah, Yaw", "Bronze"],
});

// Test 4: a doubled quote inside quotes
assert.deepEqual(parseCsvLine('"Esi ""Maame"" Owusu",Gold'), {
  ok: true,
  value: ['Esi "Maame" Owusu', "Gold"],
});

// Test 5: a quote that never closes
assert.deepEqual(parseCsvLine('"oops,b'), {
  ok: false,
  error: "Unclosed quote",
});

// ── Test 6: every line of your real CSV gives 7 fields ─────────
const sample = path.join(import.meta.dirname, "..", "data", "policies.csv");
const text = await readFile(sample, "utf8");
const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
const parsed = lines.filter((l) => l.trim() !== "").map(parseCsvLine);
assert.ok(parsed.every((r) => r.ok && r.value.length === 7));

// ── Test 7: the library version on your real file ──────────────
const table = parseCsv(text);
assert.ok(table.ok);
assert.equal(table.value.header.length, 7);
assert.equal(table.value.rows.length, 10); // all 10 data rows are good
assert.equal(table.value.errors.length, 0); // no broken lines in your CSV
assert.equal(table.value.rows[2]?.cells[1], "Mensah, Yaw");

// ── Test 8: an empty file, and a broken line ───────────────────
assert.deepEqual(parseCsv(""), { ok: false, error: "The file is empty" });
const broken = parseCsv('a,b\n1,2\n"oops,3\n4,5,6');
assert.ok(broken.ok);
assert.equal(broken.value.rows.length, 1);
assert.deepEqual(
  broken.value.errors.map((e) => e.lineNo),
  [3, 4],
);

console.log("Lab 6 passed");
