import { expect, it } from "vitest";

import type { StoreTransaction } from "@/types/Transaction";

import buildMonthlyStats from "@/utils/buildMonthlyStats";

const transactions: StoreTransaction[] = [
  {
    amount: 500,
    category: "housing",
    date: new Date(2026, 0, 20),
    id: "1",
    title: "Aluguel",
    type: "expense",
  },
  {
    amount: 200,
    category: "investments",
    date: new Date(2026, 0, 21),
    id: "2",
    title: "Aporte",
    type: "expense",
  },
  {
    amount: 300,
    category: "investments",
    date: new Date(2026, 0, 22),
    id: "3",
    title: "Dividendos",
    type: "income",
  },
  {
    amount: 100,
    category: "housing",
    date: new Date(2025, 11, 31),
    id: "4",
    title: "Conta",
    type: "expense",
  },
];

it("Agrupa por mês em ordem cronológica", () => {
  const stats = buildMonthlyStats(transactions);

  expect(stats.map(({ month }) => month)).toEqual(["2025-12", "2026-01"]);
  expect(stats[0]).toEqual({
    expenses: 100,
    expensesByCategory: { housing: 100 },
    income: 0,
    incomeByCategory: {},
    month: "2025-12",
  });
});

it("Separa categorias com mesmo título em tipos diferentes", () => {
  const [, january] = buildMonthlyStats(transactions);

  expect(january).toEqual({
    expenses: 700,
    expensesByCategory: { housing: 500, investments: 200 },
    income: 300,
    incomeByCategory: { investments: 300 },
    month: "2026-01",
  });
});

it("Não guarda categorias que não tiveram valor", () => {
  const [stats] = buildMonthlyStats([
    {
      amount: 50,
      category: "salary",
      date: new Date(2026, 0, 10),
      id: "5",
      title: "Pagamento",
      type: "income",
    },
  ]);

  expect(stats?.expensesByCategory).toEqual({});
  expect(stats?.expenses).toBe(0);
});
