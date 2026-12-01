import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router";
import { expect, it } from "vitest";

import MobileNavBar from "../../components/MobileNavBar";

it("Renderiza um link para cada rota", () => {
  render(
    <MemoryRouter>
      <MobileNavBar />
    </MemoryRouter>,
  );

  expect(
    screen.getByRole("navigation", { name: "Navegação inferior" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
    "href",
    "/dashboard",
  );
  expect(screen.getByRole("link", { name: "Transações" })).toHaveAttribute(
    "href",
    "/transactionList",
  );
});

it("Marca apenas a rota atual como ativa", () => {
  render(
    <MemoryRouter initialEntries={["/dashboard"]}>
      <MobileNavBar />
    </MemoryRouter>,
  );

  expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  expect(screen.getByRole("link", { name: "Transações" })).not.toHaveAttribute(
    "aria-current",
  );
});
