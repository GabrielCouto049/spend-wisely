import type {
  Category,
  ExpenseCategory,
  IncomeCategory,
} from "@/types/Category";

import { categoryData } from "../libs/categoriesData";

export function isCategory(id: string): id is Category {
  return isExpenseCategory(id) || isIncomeCategory(id);
}

export function isExpenseCategory(id: string): id is ExpenseCategory {
  return Object.hasOwn(categoryData.expense, id);
}

export function isIncomeCategory(id: string): id is IncomeCategory {
  return Object.hasOwn(categoryData.income, id);
}
