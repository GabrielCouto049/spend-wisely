import type { ExpenseCategory, IncomeCategory } from "./Category";

export type MonthlyStats = {
  expenses: number;
  expensesByCategory: Partial<Record<ExpenseCategory, number>>;
  income: number;
  incomeByCategory: Partial<Record<IncomeCategory, number>>;
  month: string;
};
