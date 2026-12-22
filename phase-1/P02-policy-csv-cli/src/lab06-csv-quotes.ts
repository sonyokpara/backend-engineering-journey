import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ok, err, type Result } from "./lib/result.js";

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

console.log("Lab 6 passed");
