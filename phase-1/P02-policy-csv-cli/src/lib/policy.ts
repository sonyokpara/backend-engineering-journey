import { ok, err, type Result } from "./result.js";
import { parseMoney } from "./money.js";
import { isIsoDate } from "./dates.js";

export const PLANS = ["Bronze", "Silver", "Gold"] as const;
export type Plan = (typeof PLANS)[number];

export const STATUSES = ["active", "lapsed", "cancelled"] as const;
export type Status = (typeof STATUSES)[number];

// Type Predicates
const isPlan = (v: string): v is Plan =>
  (PLANS as readonly string[]).includes(v);
const isStatus = (v: string): v is Status =>
  (STATUSES as readonly string[]).includes(v);

export type Policy = {
  id: string;
  memberName: string;
  plan: Plan;
  premiumPesewas: number;
  startDate: string;
  endDate: string;
  status: Status;
};

export const COLUMNS = [
  "policy_id",
  "member_name",
  "plan",
  "premium_ghs",
  "start_date",
  "end_date",
  "status",
] as const;

export type Column = (typeof COLUMNS)[number];

export type RowError = {
  lineNo: number;
  field: Column | "row";
  message: string;
};

/** Every column we need is there? (extra columns are fine) */
export function checkHeader(header: string[]): Result<void> {
  const missing = COLUMNS.filter((c) => !header.includes(c));
  return missing.length === 0
    ? ok(undefined)
    : err(`Missing columns: ${missing.join(", ")}`);
}

/** ["policy_id", ...] + ["P0L-0001", ...] -> {policy_id: "POL-0001", ...} */
export function toRecord(
  header: readonly string[],
  cells: readonly string[],
): Record<string, string> {
  const rec: Record<string, string> = {};
  header.forEach((name, i) => (rec[name] = (cells[i] ?? "").trim()));
  return rec;
}

export function toPolicy(
  rec: Record<string, string>,
  lineNo: number,
): Result<Policy, RowError[]> {
  const errors: RowError[] = [];
  const get = (c: Column): string => rec[c] ?? "";
  const fail = (field: Column | "row", message: string) =>
    errors.push({ lineNo, field, message });

  // 1. Policy ID: must look like POL-0001
  const id = get("policy_id");
  if (!/^POL-\d{4}$/.test(id)) {
    fail("policy_id", `must look like POL-0001 (got "${id}")`);
  }

  // 2. Member name: required
  const memberName = get("member_name");
  if (memberName === "") {
    fail("member_name", "is required");
  }

  // 3. Plan: one we sell
  const plan = get("plan");
  if (!isPlan(plan)) {
    fail("plan", `must be one of ${PLANS.join(", ")} (got "${plan}")`);
  }

  // 4. Premium: a real amount
  const premium = parseMoney(get("premium_ghs"));
  if (!premium.ok) {
    fail("premium_ghs", premium.error);
  }

  // 5. Dates: real dates, and the end isn't before the start
  const startDate = get("start_date");
  const endDate = get("end_date");
  if (!isIsoDate(startDate)) {
    fail("start_date", `must be a YYYY-MM-DD date (got "${startDate}")`);
  }

  if (!isIsoDate(endDate)) {
    fail("end_date", `must be a YYYY-MM-DD date (got "${endDate}")`);
  } else if (isIsoDate(startDate) && endDate < startDate) {
    fail("row", "end_date is before start_date");
  }

  // 6. Status: case doesn't matter ("Active" is fine)
  const status = get("status").toLowerCase();
  if (!isStatus(status)) {
    fail("status", `must be one of ${STATUSES.join(", ")} (got "${status}")`);
  }

  // 7. Any problem? Hand them all back
  if (errors.length > 0 || !premium.ok || !isPlan(plan) || !isStatus(status))
    return err(errors);

  // 8. Everything checked out: build the real Policy
  return ok({
    id,
    memberName,
    plan,
    premiumPesewas: premium.value,
    startDate,
    endDate,
    status,
  });
}
