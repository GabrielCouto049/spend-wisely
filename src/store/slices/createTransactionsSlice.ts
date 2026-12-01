import type { StateCreator } from "zustand";

import type {
  StoreTransaction,
  Transaction,
  TransactionPatch,
} from "@/types/Transaction";

import validateTransaction from "@/utils/validateTransaction";

import type { GlobalStoreType } from "../useGlobalStore";

export interface TransactionSliceType {
  addTransaction: (transaction: Transaction) => boolean;
  removeTransaction: (id: StoreTransaction["id"]) => StoreTransaction;
  transactions: StoreTransaction[];
  updateTransaction: (
    id: StoreTransaction["id"],
    data: TransactionPatch,
  ) => boolean;
}

function createTransactionId(): string {
  if (typeof crypto?.randomUUID === "function") {
    return crypto.randomUUID();
  }

  const bytes = crypto.getRandomValues(new Uint8Array(16));

  // eslint-disable-next-line unicorn/number-literal-case
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  // eslint-disable-next-line unicorn/number-literal-case
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;

  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join("-");
}

export const createTransactionSlice: StateCreator<
  GlobalStoreType,
  [],
  [],
  TransactionSliceType
> = (set, get) => {
  function isValidTransaction(transaction: Transaction): boolean {
    const errors = validateTransaction(transaction);

    if (errors.length === 0) return true;

    get().updateErrors(errors);
    return false;
  }

  return {
    addTransaction: (transaction) => {
      if (!isValidTransaction(transaction)) return false;

      set((state) => ({
        transactions: [
          ...state.transactions,
          { ...transaction, id: createTransactionId() },
        ],
      }));

      get().rebuildAnalytics();
      return true;
    },

    removeTransaction: (id) => {
      const removed = get().transactions.find((item) => item.id === id);

      if (!removed) throw new Error("transaction-not-found");

      set((state) => ({
        transactions: state.transactions.filter((item) => item.id !== id),
      }));

      get().rebuildAnalytics();
      return removed;
    },

    transactions: [],

    updateTransaction: (id, data) => {
      const current = get().transactions.find((item) => item.id === id);

      if (!current) throw new Error("transaction-not-found");

      const updated = { ...current, ...data };

      if (!isValidTransaction(updated)) return false;

      set((state) => ({
        transactions: state.transactions.map((item) =>
          item.id === id ? updated : item,
        ),
      }));

      get().rebuildAnalytics();
      return true;
    },
  };
};
