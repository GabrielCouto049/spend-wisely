import type { Category } from "@/types/Category";
import type { ExpectedError } from "@/types/ExpectedError";
import type { TransactionType } from "@/types/Transaction";

import { categoryData } from "@/libs/categoriesData";
import { errorsData } from "@/libs/errorsData";
import {
  type TransactionProps,
  transactionPropsLabels,
} from "@/libs/transactionPropsLabels";
import { transactionTypeLabels } from "@/libs/transactionTypes";
import { isExpenseCategory, isIncomeCategory } from "@/utils/categoryUtils";

export type TranslationKind = "category" | "error" | "property" | "type";

export function translate(kind: "category", id: Category): string;
export function translate(kind: "error", id: ExpectedError): string;
export function translate(kind: "property", id: TransactionProps): string;
export function translate(kind: "type", id: TransactionType): string;
export function translate(
  kind: TranslationKind,
  id: Category | ExpectedError | TransactionProps | TransactionType,
): string {
  switch (kind) {
    case "category": {
      if (isExpenseCategory(id)) return categoryData.expense[id].label;
      if (isIncomeCategory(id)) return categoryData.income[id].label;
      throw new Error("invalid-category");
    }
    case "error": {
      return errorsData[id as ExpectedError].label;
    }
    case "property": {
      return transactionPropsLabels[id as TransactionProps];
    }
    case "type": {
      return transactionTypeLabels[id as TransactionType];
    }
  }
}
