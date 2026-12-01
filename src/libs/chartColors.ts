import type { ExpenseCategory } from "@/types/Category";

import { categoryData } from "./categoriesData";

export const chartColors = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "var(--color-chart-6)",
  "var(--color-chart-7)",
  "var(--color-chart-8)",
  "var(--color-chart-9)",
  "var(--color-chart-10)",
  "var(--color-chart-11)",
  "var(--color-chart-12)",
] as const;

const expenseCategoryIds = Object.keys(categoryData.expense) as ExpenseCategory[];

export function getExpenseCategoryColor(category: ExpenseCategory): string {
  const index = expenseCategoryIds.indexOf(category);
  return chartColors[index] ?? chartColors[0];
}
