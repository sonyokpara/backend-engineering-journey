import { parseCsv } from "./csv.js";
import {
  checkHeader,
  toPolicy,
  toRecord,
  type Policy,
  type RowError,
} from "./policy.js";
import { ok, err, type Result } from "./result.js";

export type Loaded = {
  policies: Policy[];
  problems: RowError[];
  rowsRead: number;
};

export function loadPolicies(text: string): Result<Loaded> {
  // Section 1: split the file into header, rows, and broken lines
  const table = parseCsv(text);
  if (!table.ok) return err(table.error);

  const { header, rows, errors } = table.value; // unpack the three piles

  // Section 2: are all the columns we need there?
  const headerCheck = checkHeader(header);
  if (!headerCheck.ok) return err(headerCheck.error);

  // Two empty lists to fill
  const policies: Policy[] = [];
  const problems: RowError[] = [];

  // ── Section 3: lines Lab 6 couldn't even split are problems too ───
  for (const e of errors) {
    problems.push({ lineNo: e.lineNo, field: "row", message: e.message });
  }

  // ── Section 4: check every good row ───────────────────────────────
  for (const row of rows) {
    const result = toPolicy(toRecord(header, row.cells), row.lineNo);

    if (result.ok) policies.push(result.value);
    else problems.push(...result.error);
  }

  // ── Section 5: problems in file order (line 3 before line 8) ──────
  problems.sort((a, b) => a.lineNo - b.lineNo);

  // ── Section 6: the same policy ID twice? ─────────────────────────
  const seenIds = new Set<string>(); // a list that remembers what it's seen
  for (const p of policies) {
    if (seenIds.has(p.id)) return err(`Duplicate policy_id ${p.id}`);
    else seenIds.add(p.id);
  }

  // ── Done: hand back all three ────────────────────────────────────
  return ok({ policies, problems, rowsRead: rows.length + errors.length });
}
