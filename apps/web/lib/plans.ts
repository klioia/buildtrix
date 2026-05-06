import { PLAN_LABELS, PLAN_MONTHLY_CREDITS, type Plan } from "@buildtrix/shared";

export function getPlanMonthlyLimit(plan: string) {
  return PLAN_MONTHLY_CREDITS[(plan as Plan) ?? "STARTER"] ?? 30;
}

export function getPlanLabel(plan: string) {
  return PLAN_LABELS[(plan as Plan) ?? "STARTER"] ?? "Starter";
}

export function getUsageStats(plan: string, credits: number) {
  const total = getPlanMonthlyLimit(plan);
  if (total === 999999) {
    return { used: 0, total, percentage: 0 };
  }

  const used = Math.max(total - credits, 0);
  const percentage = Math.min(100, Math.round((used / total) * 100));
  return { used, total, percentage };
}
