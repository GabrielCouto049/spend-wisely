import { type StateCreator } from "zustand";

import type { MonthlyStats } from "@/types/MonthlyStats";

import buildMonthlyStats from "@/utils/buildMonthlyStats";

import type { GlobalStoreType } from "../useGlobalStore";

export interface AnalyticsSliceType {
  monthlyStats: MonthlyStats[];
  rebuildAnalytics: () => void;
}

export const createAnalyticsSlice: StateCreator<
  GlobalStoreType,
  [],
  [],
  AnalyticsSliceType
> = (set, get) => ({
  monthlyStats: [],

  // Talvez seja bom usar um useMemo ou useEffect
  // para que os dados se atualizem sozinhos sem precisar de chamada manual
  rebuildAnalytics: () => {
    set({ monthlyStats: buildMonthlyStats(get().transactions) });
  },
});
