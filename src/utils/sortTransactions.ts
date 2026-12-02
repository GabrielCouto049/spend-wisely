import type { TransactionProps } from "@/libs/transactionPropsLabels";
import type { StoreTransaction } from "@/types/Transaction";

import { APP_LOCALE } from "@/utils/formatters";

import { translate } from "./translate";

type SortingOrder = "down" | "up";

const collator = new Intl.Collator(APP_LOCALE, { sensitivity: "base" });

const comparators: Record<
  TransactionProps,
  (a: StoreTransaction, b: StoreTransaction) => number
> = {
  category: (a, b) =>
    collator.compare(
      translate("category", a.category),
      translate("category", b.category),
    ),
  date: (a, b) => a.date.getTime() - b.date.getTime(),
  title: (a, b) => collator.compare(a.title, b.title),
  type: (a, b) =>
    collator.compare(translate("type", a.type), translate("type", b.type)),
  value: (a, b) => a.amount - b.amount,
};

export default function sortTransactions(
  transactions: readonly StoreTransaction[],
  criteria: TransactionProps,
  order: SortingOrder,
): StoreTransaction[] {
  const direction = order === "up" ? 1 : -1;

  return transactions.toSorted(
    (a, b) => comparators[criteria](a, b) * direction,
  );
}
