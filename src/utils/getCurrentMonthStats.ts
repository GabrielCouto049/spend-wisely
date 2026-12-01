import { format } from "date-fns";

import type { MonthlyStats } from "@/types/MonthlyStats";

export default function getCurrentMonthStats(
  monthlyStats: readonly MonthlyStats[],
): MonthlyStats | undefined {
  const currentMonth = format(new Date(), "yyyy-MM");

  return monthlyStats.find((stats) => stats.month === currentMonth);
}
