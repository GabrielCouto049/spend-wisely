import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { useGlobalStore } from "../../store/useGlobalStore";

beforeEach(() => {
  useGlobalStore.setState({
    isToastOpen: false,
    theme: "light",
    toastMessage: "",
  });
});

afterEach(() => {
  vi.useRealTimers();
});

it("Exibe e fecha o Toast com a mensagem informada", () => {
  vi.useFakeTimers();
  useGlobalStore.getState().notify("Transação excluída com sucesso!");

  expect(useGlobalStore.getState()).toEqual(
    expect.objectContaining({
      isToastOpen: true,
      toastMessage: "Transação excluída com sucesso!",
    }),
  );

  vi.advanceTimersByTime(2000);

  expect(useGlobalStore.getState().isToastOpen).toBe(false);
});

it("Substitui a mensagem ao abrir um novo Toast", () => {
  vi.useFakeTimers();
  useGlobalStore.getState().notify("Primeira mensagem");
  useGlobalStore.getState().notify("Segunda mensagem");

  expect(useGlobalStore.getState().toastMessage).toBe("Segunda mensagem");

  vi.advanceTimersByTime(2000);

  expect(useGlobalStore.getState().isToastOpen).toBe(false);
});

it("Troca o tema da forma correta", () => {
  const setTheme = useGlobalStore.getState().setTheme;

  setTheme("dark");
  expect(useGlobalStore.getState().theme).toBe("dark");

  setTheme("light");
  expect(useGlobalStore.getState().theme).toBe("light");

  setTheme();
  expect(useGlobalStore.getState().theme).toBe("dark");

  setTheme();
  expect(useGlobalStore.getState().theme).toBe("light");
});
