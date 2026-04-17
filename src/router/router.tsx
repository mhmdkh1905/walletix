import { createBrowserRouter, Navigate } from "react-router-dom";

import RootLayout from "../components/layout/rootLayout/RootLayout.tsx";
import Dashboard from "../pages/dashboard/Dashboard.tsx";
import Insights from "../pages/insights/Insights.tsx";
import Transactions from "../pages/Transactions/Transactions.tsx";
import Settings from "../pages/settings/Settings.tsx";
import Login from "../pages/login/Login.tsx";
import Register from "../pages/register/Register.tsx";
import ProtectedRoute from "./ProtectedRoute.tsx";
import PublicRoute from "./PublicRoute.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <RootLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "insights", element: <Insights /> },
      { path: "transactions", element: <Transactions /> },
      { path: "settings", element: <Settings /> },
    ],
  },
  {
    path: "/login",
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: "/register",
    element: (
      <PublicRoute>
        <Register />
      </PublicRoute>
    ),
  },
]);
export default router;
