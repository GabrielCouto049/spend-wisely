import { createBrowserRouter, Navigate } from "react-router";

import App from "../App";
import Dashboard from "../components/Dashboard/Dashboard";
import ErrorPage from "../components/shared/ErrorPage";
import TransactionList from "../components/TransactionList";

export const navigationRoutes = [
  { Component: Dashboard, label: "Dashboard", path: "dashboard" },
  { Component: TransactionList, label: "Transações", path: "transactionList" },
] as const;

export const routes = [
  {
    children: [
      {
        element: <Navigate replace to="/dashboard" />,
        index: true,
      },
      ...navigationRoutes,
    ],
    Component: App,
    errorElement: <ErrorPage />,
    path: "/",
  },
];

export const router = createBrowserRouter(routes);