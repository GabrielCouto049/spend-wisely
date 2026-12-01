import type { ExpenseCategory, IncomeCategory } from "./Category";

export type StoreTransaction = Transaction & { id: string };

export type Transaction = TransactionFields & TypeCategoryPair;

export type TransactionPatch =
  | Partial<TransactionFields>
  | (Partial<TransactionFields> & TypeCategoryPair);

export type TransactionType = "expense" | "income";

export type TypeCategoryPair =
  | { category: ExpenseCategory; type: "expense"; }
  | { category: IncomeCategory; type: "income"; };

type TransactionFields = {
  amount: number;
  date: Date;
  title: string;
};
