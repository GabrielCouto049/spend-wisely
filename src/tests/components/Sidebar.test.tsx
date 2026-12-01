import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router";
import { expect, it } from "vitest";

import Sidebar from "../../components/Sidebar";

it("Renderiza um link para cada rota", () => {
  render(
    <MemoryRouter>
      <Sidebar />
    </MemoryRouter>,
  );

  //Hardcoded porque tem apenas 2 links, refatoração será necessaria com o crescimento do projeto

  expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
    "href",
    "/dashboard",
  );
  expect(screen.getByRole("link", { name: "Transações" })).toHaveAttribute(
    "href",
    "/transactionList",
  );
});
