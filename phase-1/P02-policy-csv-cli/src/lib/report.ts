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
