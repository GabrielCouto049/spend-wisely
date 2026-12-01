import type { categoryData } from "../libs/categoriesData";

export type Category = ExpenseCategory | IncomeCategory;
export type ExpenseCategory = keyof typeof categoryData.expense;
export type IncomeCategory = keyof typeof categoryData.income;
