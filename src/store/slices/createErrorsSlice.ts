import { type StateCreator } from "zustand";

import type { ExpectedError } from "@/types/ExpectedError";

import { errorsData } from "@/libs/errorsData";

import type { GlobalStoreType } from "../useGlobalStore";

export interface ErrorSliceType {
  errors: Record<ExpectedError, boolean>;
  resetErrors: () => void;
  updateErrors: (errors: ExpectedError[]) => void;
}

const errorIds = Object.keys(errorsData) as ExpectedError[];

const createErrorState = (activeErrors: readonly ExpectedError[] = []) =>
  Object.fromEntries(
    errorIds.map((error) => [error, activeErrors.includes(error)]),
  ) as Record<ExpectedError, boolean>;

export const createErrorSlice: StateCreator<
  GlobalStoreType,
  [],
  [],
  ErrorSliceType
> = (set) => ({
  errors: createErrorState(),

  resetErrors: () => {
    set({ errors: createErrorState() });
  },

  updateErrors: (errors) => {
    set({ errors: createErrorState(errors) });
  },
});
