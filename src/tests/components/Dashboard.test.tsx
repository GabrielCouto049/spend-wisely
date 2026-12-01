import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { format } from "date-fns";
import { beforeEach, expect, it } from "vitest";

import Dashboard from "../../components/Dashboard/Dashboard";
import { useGlobalStore } from "../../store/useGlobalStore";

const currentMonth = format(new Date(), "yyyy-MM");

beforeEach(() => {
  useGlobalStore.setState({ monthlyStats: [] });
});

it("Mostra estado vazio nos gráficos quando não há transações", () => {
  render(<Dashboard />);

  expect(
    screen.getAllByText("Nenhuma transação criada. Crie uma para ver seus gráficos."),
  ).toHaveLength(3);
});

it("Mostra gastos e ganhos do mês atual nos cards", () => {
  useGlobalStore.setState({
    monthlyStats: [
      {
        expenses: 100,
        expensesByCategory: { housing: 100 },
        income: 250,
        incomeByCategory: { salary: 250 },
        month: currentMonth,
      },
    ],
  });

  render(<Dashboard />);

  expect(screen.getByText("R$ 100,00")).toBeInTheDocument();
  expect(screen.getByText("R$ 250,00")).toBeInTheDocument();
});

it("Não usa o último mês quando ele não é o mês atual", () => {
  useGlobalStore.setState({
    monthlyStats: [
      {
        expenses: 100,
        expensesByCategory: { housing: 100 },
        income: 250,
        incomeByCategory: { salary: 250 },
        month: "2020-01",
      },
    ],
  });

  render(<Dashboard />);

  expect(screen.getAllByText("R$ 0,00")).toHaveLength(2);
});
