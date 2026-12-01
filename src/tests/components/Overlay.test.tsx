import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { beforeEach, expect, it, vi } from "vitest";

import Overlay from "../../components/shared/Overlay";

beforeEach(() => {
  Object.defineProperties(HTMLDialogElement.prototype, {
    close: {
      configurable: true,
      value: vi.fn(function (this: HTMLDialogElement) {
        this.open = false;
        this.dispatchEvent(new Event("close"));
      }),
    },
    showModal: {
      configurable: true,
      value: vi.fn(function (this: HTMLDialogElement) {
        this.open = true;
      }),
    },
  });
});

it("Abre o diálogo com o título e o conteúdo", () => {
  render(
    <Overlay onClose={() => {}} open title="Nova transação">
      <p>Formulário</p>
    </Overlay>,
  );

  expect(screen.getByRole("dialog")).toHaveAttribute("open");
  expect(
    screen.getByRole("heading", { name: "Nova transação" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Formulário")).toBeInTheDocument();
});

it("Fecha o diálogo quando open passa a ser falso", () => {
  const { rerender } = render(
    <Overlay onClose={() => {}} open title="Nova transação">
      <p>Formulário</p>
    </Overlay>,
  );

  rerender(
    <Overlay onClose={() => {}} open={false} title="Nova transação">
      <p>Formulário</p>
    </Overlay>,
  );

  expect(screen.getByRole("dialog", { hidden: true })).not.toHaveAttribute(
    "open",
  );
  expect(screen.queryByText("Formulário")).not.toBeInTheDocument();
});

it("Fecha ao clicar no botão de fechar", async () => {
  const user = userEvent.setup();
  const onClose = vi.fn();

  render(
    <Overlay onClose={onClose} open title="Nova transação">
      <p>Formulário</p>
    </Overlay>,
  );

  await user.click(screen.getByRole("button", { name: /fechar/i }));

  expect(onClose).toHaveBeenCalledOnce();
});

it("Fecha ao receber um pedido de cancelamento", () => {
  const onClose = vi.fn();

  render(
    <Overlay onClose={onClose} open title="Nova transação">
      <p>Formulário</p>
    </Overlay>,
  );

  fireEvent(
    screen.getByRole("dialog"),
    new Event("cancel", { bubbles: true }),
  );

  // Simula o fechamento nativo realizado pelo navegador após o cancelamento.
  fireEvent(
    screen.getByRole("dialog"),
    new Event("close"),
  );

  expect(onClose).toHaveBeenCalledOnce();
});
