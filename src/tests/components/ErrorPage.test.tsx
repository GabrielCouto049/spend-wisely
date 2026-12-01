import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { expect, it } from "vitest";

import { routes } from "../../routes/appRoutes";

it("Volta para o dashboard ao clicar no botão", async () => {
  const router = createMemoryRouter(routes, {
    initialEntries: ["/rota-inexistente"],
  });

  const user = userEvent.setup();

  render(<RouterProvider router={router} />);

  await user.click(screen.getByRole("link"));

  expect(router.state.location.pathname).toBe("/dashboard");
});