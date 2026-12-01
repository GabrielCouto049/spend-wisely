import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";

import type { StoreTransaction } from "../../types/Transaction";

import Toast from "../../components/shared/Toast";
import TransactionForm from "../../components/TransactionForm/TransactionForm";
import { useGlobalStore } from "../../store/useGlobalStore";

const user = userEvent.setup();

function renderForm() {
  const onClose = vi.fn();
  const onSave = vi.fn(() => true);

  render(
    <>
      <TransactionForm onClose={onClose} onSave={onSave} />
      <Toast />
    </>,
  );

  return { onClose, onSave };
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

  useGlobalStore.setState({ isToastOpen: false, toastMessage: "" });
  useGlobalStore.getState().resetErrors();
});

it("Possui botões de salvar e cancelar", () => {
  renderForm();

  expect(
    screen.getByRole("button", { name: /criar transação/i }),
  ).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /cancelar/i })).toBeInTheDocument();
});

it("Troca as categorias ao trocar o tipo da transação", async () => {
  renderForm();

  expect(screen.getByRole("radio", { name: "Moradia" })).toBeChecked();
  expect(
    screen.queryByRole("radio", { name: "Salário" }),
  ).not.toBeInTheDocument();

  await user.click(screen.getByRole("radio", { name: "Ganho" }));

  expect(screen.getByRole("radio", { name: "Salário" })).toBeChecked();
  expect(
    screen.queryByRole("radio", { name: "Moradia" }),
  ).not.toBeInTheDocument();

  await user.click(screen.getByRole("radio", { name: "Despesa" }));

  expect(screen.getByRole("radio", { name: "Moradia" })).toBeChecked();
});

it("Salva a transação e fecha o formulário", async () => {
  const { onClose, onSave } = renderForm();

  await user.type(screen.getByLabelText(/título/i), "Site freelancer");
  await user.type(screen.getByLabelText(/valor/i), "250");
  await user.click(screen.getByRole("radio", { name: "Ganho" }));
  await user.click(screen.getByRole("radio", { name: "Freelance" }));
  await user.click(screen.getByRole("button", { name: /criar transação/i }));

  expect(onSave).toHaveBeenCalledWith({
    amount: 250,
    category: "freelance",
    date: expect.any(Date),
    title: "Site freelancer",
    type: "income",
  });
  expect(onClose).toHaveBeenCalledOnce();
  expect(useGlobalStore.getState().toastMessage).toBe(
    "Transação criada com sucesso!",
  );
});

it("Fecha o formulário ao clicar no botão de cancelar", async () => {
  const { onClose } = renderForm();

  await user.click(screen.getByRole("button", { name: /cancelar/i }));

  expect(onClose).toHaveBeenCalledOnce();
});

it("Desabilita o botão até todos os campos estarem preenchidos", async () => {
  const { onSave } = renderForm();

  await user.click(screen.getByRole("button", { name: /criar transação/i }));

  expect(screen.getByRole("button", { name: /criar transação/i })).toBeDisabled();
  expect(onSave).not.toHaveBeenCalled();
});

it("Habilita o botão quando os campos estiverem preenchidos", async () => {
  const { onSave } = renderForm();

  const saveButton = screen.getByRole("button", {
    name: /criar transação/i,
  });

  await user.type(screen.getByLabelText(/título/i), "Site freelancer");
  await user.type(screen.getByLabelText(/valor/i), "250");

  expect(saveButton).toBeEnabled();

  await user.click(saveButton);

  expect(onSave).toHaveBeenCalledOnce();
});

it("Interpreta vírgula decimal digitada no teclado mobile", async () => {
  const { onSave } = renderForm();

  await user.type(screen.getByLabelText(/título/i), "Site freelancer");
  await user.type(screen.getByLabelText(/valor/i), "250,50");
  await user.click(screen.getByRole("button", { name: /criar transação/i }));

  expect(onSave).toHaveBeenCalledWith(
    expect.objectContaining({ amount: 250.5 }),
  );
});

it("Mantém o formulário aberto quando a gravação falha", async () => {
  const onClose = vi.fn();
  const onSave = vi.fn(() => false);

  render(<TransactionForm onClose={onClose} onSave={onSave} />);

  await user.type(screen.getByLabelText(/título/i), "Site freelancer");
  await user.type(screen.getByLabelText(/valor/i), "250");
  await user.click(screen.getByRole("button", { name: /criar transação/i }));

  expect(onClose).not.toHaveBeenCalled();
  expect(screen.getByLabelText(/título/i)).toHaveValue("Site freelancer");
});

it("Mostra erro quando a gravação lança exceção", async () => {
  const onClose = vi.fn();
  const onSave = vi.fn(() => {
    throw new Error("unexpected");
  });

  render(
    <>
      <TransactionForm onClose={onClose} onSave={onSave} />
      <Toast />
    </>,
  );

  await user.type(screen.getByLabelText(/título/i), "Site freelancer");
  await user.type(screen.getByLabelText(/valor/i), "250");
  await user.click(screen.getByRole("button", { name: /criar transação/i }));

  expect(
    screen.getByText("Não foi possível salvar a transação. Tente novamente."),
  ).toBeInTheDocument();
  expect(onClose).not.toHaveBeenCalled();
});

it("Preenche e salva os dados ao editar uma transação", async () => {
  const transaction: StoreTransaction = {
    amount: 250.5,
    category: "freelance",
    date: new Date(2026, 0, 10),
    id: "1",
    title: "Site freelancer",
    type: "income",
  };
  const onClose = vi.fn();
  const onSave = vi.fn(() => true);

  render(
    <TransactionForm
      onClose={onClose}
      onSave={onSave}
      transaction={transaction}
    />,
  );

  expect(screen.getByLabelText(/título/i)).toHaveValue("Site freelancer");
  expect(screen.getByLabelText(/valor/i)).toHaveValue("250,5");
  expect(screen.getByRole("radio", { name: "Freelance" })).toBeChecked();

  await user.click(
    screen.getByRole("button", { name: /salvar alterações/i }),
  );

  expect(onSave).toHaveBeenCalledWith({
    amount: 250.5,
    category: "freelance",
    date: transaction.date,
    title: "Site freelancer",
    type: "income",
  });
  expect(onClose).toHaveBeenCalledOnce();
  expect(useGlobalStore.getState().toastMessage).toBe(
    "Transação atualizada com sucesso!",
  );
});
