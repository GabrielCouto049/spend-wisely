import type { ReactNode } from "react";

import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import type { StoreTransaction } from "../../types/Transaction";

import TransactionList from "../../components/TransactionList";
import { useGlobalStore } from "../../store/useGlobalStore";

vi.mock("@react-pdf/renderer", () => ({
  PDFDownloadLink: ({
    children,
  }: {
    children: (state: { loading: boolean }) => ReactNode;
  }) => children({ loading: false }),
}));

vi.mock("../../components/TransactionsPdf", () => ({
  default: () => "",
}));

const transactions = [
  {
    amount: 300,
    category: "housing",
    date: new Date(2026, 0, 20),
    id: "1",
    title: "Casa",
    type: "expense",
  },
  {
    amount: 100,
    category: "bills",
    date: new Date(2026, 0, 10),
    id: "2",
    title: "Luz",
    type: "expense",
  },
  {
    amount: 200,
    category: "salary",
    date: new Date(2026, 0, 30),
    id: "3",
    title: "Salário",
    type: "income",
  },
] satisfies StoreTransaction[];

function getTitles() {
  return screen
    .getAllByRole("row")
    .slice(1)
    .map((row) => within(row).getAllByRole("cell")[0]?.textContent);
}

beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    close: {
      configurable: true,
      value: vi.fn(function (this: HTMLDialogElement) {
        this.open = false;
        this.dispatchEvent(new Event("close", { bubbles: true }));
      }),
    },
    showModal: {
      configurable: true,
      value: vi.fn(function (this: HTMLDialogElement) {
        this.open = true;
      }),
    },
  });

  useGlobalStore.setState({
    isToastOpen: false,
    transactions,
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

it("Mostra categoria e tipo em português na tabela", () => {
  useGlobalStore.setState({ transactions: transactions.slice(0, 1) });
  render(<TransactionList />);

  expect(screen.getByRole("cell", { name: "Moradia" })).toBeInTheDocument();
  expect(screen.getByRole("cell", { name: "Despesa" })).toBeInTheDocument();
});

it("Ordena a tabela pelo critério escolhido no select", async () => {
  const user = userEvent.setup();
  render(<TransactionList />);

  expect(getTitles()).toEqual(["Casa", "Luz", "Salário"]);

  await user.selectOptions(
    screen.getByRole("combobox", { name: "Ordenar por:" }),
    "value",
  );

  expect(getTitles()).toEqual(["Luz", "Salário", "Casa"]);
});

it("Inverte a ordem da tabela com o botão", async () => {
  const user = userEvent.setup();
  render(<TransactionList />);

  await user.click(screen.getByRole("button", { name: "Ordem crescente" }));

  expect(getTitles()).toEqual(["Salário", "Luz", "Casa"]);
  expect(
    screen.getByRole("button", { name: "Ordem decrescente" }),
  ).toBeInTheDocument();
});

it("Não entra em loop de atualizações ao montar em StrictMode", () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  render(
    <StrictMode>
      <TransactionList />
    </StrictMode>,
  );

  expect(
    screen.getByRole("heading", { name: "Lista de transações" }),
  ).toBeInTheDocument();

  const hasLoopError = consoleError.mock.calls.some(([message]) =>
    String(message).includes("Maximum update depth exceeded"),
  );
  expect(hasLoopError).toBe(false);
});

it("Abre o formulário preenchido ao editar uma transação", async () => {
  const user = userEvent.setup();
  render(<TransactionList />);

  await user.click(screen.getByRole("button", { name: "Editar Casa" }));

  expect(
    screen.getByRole("heading", { name: "Editar transação" }),
  ).toBeInTheDocument();
  expect(screen.getByLabelText(/título/i)).toHaveValue("Casa");
  expect(screen.getByLabelText(/valor/i)).toHaveValue("300");
});

it("Exclui uma transação após confirmação", async () => {
  const user = userEvent.setup();
  render(<TransactionList />);

  await user.click(screen.getByRole("button", { name: "Excluir Casa" }));

  expect(
    screen.getByRole("heading", { name: "Excluir transação" }),
  ).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Excluir" }));

  expect(useGlobalStore.getState().transactions).toHaveLength(2);
  expect(screen.queryByRole("cell", { name: "Casa" })).not.toBeInTheDocument();
});

it("Cancela a exclusão sem remover a transação", async () => {
  const user = userEvent.setup();
  render(<TransactionList />);

  await user.click(screen.getByRole("button", { name: "Excluir Casa" }));
  await user.click(screen.getByRole("button", { name: "Cancelar" }));

  expect(useGlobalStore.getState().transactions).toHaveLength(3);
  expect(screen.getByRole("cell", { name: "Casa" })).toBeInTheDocument();
});
