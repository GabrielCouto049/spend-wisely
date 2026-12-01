import { format } from "date-fns";
import { beforeEach, expect, it } from "vitest";

import { useGlobalStore } from "../../store/useGlobalStore";

const month = format(new Date(), "yyyy-MM");

const transaction = {
  amount: 100,
  category: "housing",
  date: new Date(),
  title: "Aluguel",
  type: "expense",
} as const;

beforeEach(() => {
  useGlobalStore.setState({ monthlyStats: [], transactions: [] });
});

it("Reconstrói o cache ao adicionar, editar e remover transação", () => {
  expect(useGlobalStore.getState().addTransaction({ ...transaction })).toBe(true);
  expect(useGlobalStore.getState().monthlyStats).toEqual([
    expect.objectContaining({ expenses: 100, month }),
  ]);

  const [added] = useGlobalStore.getState().transactions;

  if (!added) throw new Error("transaction-not-added");

  expect(
    useGlobalStore.getState().updateTransaction(added.id, { amount: 250 }),
  ).toBe(true);
  expect(useGlobalStore.getState().monthlyStats).toEqual([
    expect.objectContaining({ expenses: 250, month }),
  ]);

  useGlobalStore.getState().removeTransaction(added.id);
  expect(useGlobalStore.getState().monthlyStats).toEqual([]);
});
