import { ok, err, type Result } from "./result.js";

export function parseMoney(text: string): Result<number> {
  const t = text.trim();

  // Allowed: digits, then optionally dot and 1-2 digits. Nothing else
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(t))
    return err(`must be an amount like 250.00 (got "${text}")`);

  const [cedis, pesewas = ""] = t.split("."); // "120.50" -> "120" and "50"
  return ok(Number(cedis) * 100 + Number(pesewas.padEnd(2, "0")));
}
