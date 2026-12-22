import { ok, err, type Result } from "./result.js";

export type Line = { lineNo: number; text: string };

export function splitLines(text: string): Line[] {
  const clean = text.startsWith("\uFEFF") ? text.slice(1) : text;
  return clean
    .split(/\r?\n/)
    .map((t, i) => ({ lineNo: i + 1, text: t }))
    .filter((l) => l.text.trim() !== "");
}

export function parseCsvLine(line: string): Result<string[]> {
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

export type CsvRow = { lineNo: number; cells: string[] };
export type CsvError = { lineNo: number; message: string };
export type CsvTable = { header: string[]; rows: CsvRow[]; errors: CsvError[] };

export function parseCsv(text: string): Result<CsvTable> {
  const lines = splitLines(text);
  const [first, ...rest] = lines;

  // Step A: no line at all?
  if (first === undefined) return err("The file is empty");

  // Step B: read the header
  const h = parseCsvLine(first.text);

  // if header is broken, return with error
  if (!h.ok) return err(`Header: ${h.error}`);

  const header = h.value.map((name) => name.trim().toLowerCase());

  // Step C: sort the other lines into two piles
  const rows: CsvRow[] = [];
  const errors: CsvError[] = [];

  for (const line of rest) {
    const r = parseCsvLine(line.text);

    if (!r.ok) {
      errors.push({ lineNo: line.lineNo, message: r.error });
    } else if (r.value.length !== header.length) {
      errors.push({
        lineNo: line.lineNo,
        message: `Expected ${header.length} cells, got ${r.value.length}`,
      });
    } else {
      rows.push({ lineNo: line.lineNo, cells: r.value });
    }
  }

  // Step D: hand back everything
  return ok({ header, rows, errors });
}
