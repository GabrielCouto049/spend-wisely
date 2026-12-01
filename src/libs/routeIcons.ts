import {
  LayoutDashboard,
  List,
} from "lucide-react";

import { navigationRoutes } from "../routes/appRoutes";

//ADICIONA UM ICONE PARA CADA ROTA DO PROJETO

export const routeIcons = {
  dashboard: LayoutDashboard,
  transactionList: List,
} satisfies Record<
  (typeof navigationRoutes)[number]["path"],
  React.ElementType
>;