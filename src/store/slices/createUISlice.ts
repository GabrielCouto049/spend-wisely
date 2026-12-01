import { type StateCreator } from "zustand";

import { getSystemTheme, type Theme } from "@/libs/theme";

import type { GlobalStoreType } from "../useGlobalStore";

export interface UISliceType {
  isToastOpen: boolean;
  notify: (message?: string) => void;
  setTheme: (newTheme?: Theme) => void;
  theme: Theme;
  toastMessage: string;
}

export const createUISlice: StateCreator<
  GlobalStoreType,
  [],
  [],
  UISliceType
> = (set, get) => {
  let toastTimer: ReturnType<typeof setTimeout> | undefined;

  return {
    isToastOpen: false,

    notify: (message = "Operação concluída com sucesso!") => {
      if (toastTimer) clearTimeout(toastTimer);

      set({ isToastOpen: true, toastMessage: message });

      toastTimer = setTimeout(() => {
        toastTimer = undefined;
        set({ isToastOpen: false });
      }, 2000);
    },

    setTheme: (newTheme) =>
      set({ theme: newTheme ?? (get().theme === "dark" ? "light" : "dark") }),

    theme: getSystemTheme(),

    toastMessage: "",
  };
};
