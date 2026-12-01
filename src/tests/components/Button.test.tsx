import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Star } from "lucide-react";
import { expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";

import Button from "../../components/shared/Button";

it("Renderiza o texto correto", () => {
  render(<Button Icon={Star} text="Exemplo" />);

  expect(screen.getByText("Exemplo")).toBeInTheDocument();
});

it("Executa a função ao clicar", async () => {
  const onClick = vi.fn();
  const user = userEvent.setup();

  render(<Button onClick={onClick} text="Exemplo" />);

  await user.click(screen.getByRole("button", { name: "Exemplo" }));

  expect(onClick).toHaveBeenCalledOnce();
});

it("Não Executa a função ao clicar se estiver desabilitado", async () => {
  const onClick = vi.fn();
  const user = userEvent.setup();

  render(<Button disabled onClick={onClick} text="Exemplo" />);

  await user.click(screen.getByRole("button", { name: "Exemplo" }));

  expect(onClick).not.toHaveBeenCalled();
});

it("Mostra um tooltip ao passar o mouse no botão de ícone", async () => {
  const user = userEvent.setup();

  render(
    <Button
      ariaLabel="Favoritar"
      Icon={Star}
      toolTip="Adicionar aos favoritos"
    />,
  );

  await user.hover(screen.getByRole("button", { name: "Favoritar" }));

  expect(
    await screen.findByRole("tooltip", { name: "Adicionar aos favoritos" }),
  ).toBeInTheDocument();
});
