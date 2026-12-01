import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Theme } from "@/libs/theme";
import type { StoreTransaction } from "@/types/Transaction";

import {
  type AnalyticsSliceType,
  createAnalyticsSlice,
} from "./slices/createAnalyticsSlice";
import { createErrorSlice, type ErrorSliceType } from "./slices/createErrorsSlice";
import {
  createTransactionSlice,
  type TransactionSliceType,
} from "./slices/createTransactionsSlice";
import { createUISlice, type UISliceType } from "./slices/createUISlice";

export type GlobalStoreType = AnalyticsSliceType &
  ErrorSliceType &
  TransactionSliceType &
  UISliceType;

type PersistedStoreType = {
  theme: Theme;
  transactions: StoreTransaction[];
};

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}T/;

function reviveDates(_key: string, value: unknown): unknown {
  return typeof value === "string" && ISO_DATE_PATTERN.test(value) ? new Date(value) : value;
}

const storage = createJSONStorage<PersistedStoreType>(() => localStorage, {
  reviver: reviveDates,
});

function onRehydrate(state?: GlobalStoreType) {
  state?.rebuildAnalytics();
}

export const useGlobalStore = create<GlobalStoreType>()(
  persist(
    (...a) => ({
      ...createTransactionSlice(...a),
      ...createAnalyticsSlice(...a),
      ...createErrorSlice(...a),
      ...createUISlice(...a),
    }),
    {
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...(persistedState as Partial<PersistedStoreType>),
      }),
      name: "expense-manager",
      onRehydrateStorage: () => onRehydrate,
      partialize: (state) => ({
        theme: state.theme,
        transactions: state.transactions,
      }),
      storage,
      version: 1,
    },
  ),
);
