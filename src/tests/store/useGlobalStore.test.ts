import { beforeEach, expect, it } from "vitest";

import { useGlobalStore } from "../../store/useGlobalStore";

const storedDate = "2026-01-10T03:00:00.000Z";

beforeEach(() => {
  localStorage.clear();
  useGlobalStore.setState({
    isToastOpen: false,
    monthlyStats: [],
    theme: "light",
    transactions: [],
  });
});

it("Persiste apenas as transações e o tema", () => {
  useGlobalStore.setState({ isToastOpen: true, toastMessage: "Mensagem" });

  const stored = JSON.parse(localStorage.getItem("expense-manager") ?? "{}") as {
    state: Record<string, unknown>;
  };

  expect(stored.state).toEqual({
    theme: "light",
    transactions: [],
  });
});

it("Restaura transações, datas e tema ao reidratar", async () => {
  localStorage.setItem(
    "expense-manager",
    JSON.stringify({
      state: {
        theme: "dark",
        transactions: [
          {
            amount: 100,
            category: "housing",
            date: storedDate,
            id: "1",
            title: "Aluguel",
            type: "expense",
          },
        ],
      },
      version: 1,
    }),
  );

  await useGlobalStore.persist.rehydrate();

  const state = useGlobalStore.getState();

  expect(state.theme).toBe("dark");
  expect(state.transactions[0]?.date).toBeInstanceOf(Date);
  expect(state.transactions[0]?.date.toISOString()).toBe(storedDate);
  expect(state.monthlyStats).toEqual([
    expect.objectContaining({ expenses: 100, month: "2026-01" }),
  ]);
});
