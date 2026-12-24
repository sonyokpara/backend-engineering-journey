import { daysBetween, monthKey, toIsoDate } from "./dates.js";
import { PLANS, type Plan, type Policy } from "./policy.js";

export const activeOnly = (ps: readonly Policy[]): Policy[] =>
  ps.filter((p) => p.status === "active");

export function countByPlan(ps: readonly Policy[]): Record<Plan, number> {
  // Step 1: a tally sheet with every plan at 0
  const counts = Object.fromEntries(PLANS.map((p) => [p, 0])) as Record<
    Plan,
    number
  >;

  // Step 2: one tick per policy
  for (const p of ps) counts[p.plan] += 1;

  return counts;
}

export const totalPremiums = (ps: readonly Policy[]): number =>
  ps.reduce((sum, p) => sum + p.premiumPesewas, 0);

export type Expiring = Policy & { daysLeft: number };

export function expiringInMonth(
  ps: readonly Policy[],
  today: Date,
): Expiring[] {
  const month = monthKey(today);
  const todayIso = toIsoDate(today);
  return ps
    .filter((p) => p.endDate.startsWith(month))
    .map((p) => ({ ...p, daysLeft: daysBetween(todayIso, p.endDate) }))
    .toSorted(
      (a, b) => a.endDate.localeCompare(b.endDate) || a.id.localeCompare(b.id),
    );
}

export type Report = {
  month: string;
  activeCount: number;
  byPlan: Record<Plan, number>;
  totalPesewas: number;
  expiring: Expiring[];
};

export function buildReport(all: readonly Policy[], today: Date): Report {
  const active = activeOnly(all);
  return {
    month: monthKey(today),
    activeCount: active.length,
    byPlan: countByPlan(active),
    totalPesewas: totalPremiums(active),
    expiring: expiringInMonth(active, today),
  };
}
