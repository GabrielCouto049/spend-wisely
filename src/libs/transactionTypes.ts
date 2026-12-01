import type { TransactionType } from "@/types/Transaction";

export const transactionTypeLabels = {
  expense: "Despesa",
  income: "Ganho",
} satisfies Record<TransactionType, string>;
