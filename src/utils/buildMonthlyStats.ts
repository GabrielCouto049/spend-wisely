import { format } from "date-fns";

import type { MonthlyStats } from "@/types/MonthlyStats";
import type { StoreTransaction } from "@/types/Transaction";

// Itera sobre as transações e classifica-as por mês e categoria.
export default function buildMonthlyStats(
  transactions: readonly StoreTransaction[],
): MonthlyStats[] {
  const byMonth = new Map<string, MonthlyStats>();
  const monthlyStats: MonthlyStats[] = [];

  for (const transaction of transactions) {
    const month = format(transaction.date, "yyyy-MM");

    let stats = byMonth.get(month);

    if (!stats) {
      stats = {
        expenses: 0,
        expensesByCategory: {},
        income: 0,
        incomeByCategory: {},
        month,
      };
      byMonth.set(month, stats);
      monthlyStats.push(stats);
    }

    if (transaction.type === "expense") {
      stats.expenses += transaction.amount;
      stats.expensesByCategory[transaction.category] =
        (stats.expensesByCategory[transaction.category] ?? 0) + transaction.amount;
    } else {
      stats.income += transaction.amount;
      stats.incomeByCategory[transaction.category] =
        (stats.incomeByCategory[transaction.category] ?? 0) + transaction.amount;
    }
  }

  return monthlyStats.toSorted((a, b) => a.month.localeCompare(b.month));
}
