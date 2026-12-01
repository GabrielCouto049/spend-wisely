import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";

import { applyTheme } from "./libs/theme";
import { router } from "./routes/appRoutes.tsx";
import { useGlobalStore } from "./store/useGlobalStore.ts";
import "./styles/global.css";

applyTheme(useGlobalStore.getState().theme);

createRoot(document.querySelector("#root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
