import "./App.css"
import LandingPage from "./pages/LandingPage";
import Login from "./components/customerportal/Login";
import Register from "./components/customerportal/Register";
import SettingsPage from "./components/customerportal/Settings";
import { RouterProvider, createBrowserRouter } from "react-router";
import DashboardLayout from "./components/customerportal/DashboardLayout";
import DashboardHome from "./components/customerportal/DashboardHome";
import CirclesPage from "./components/customerportal/CirclePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />, // layout wrapper
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "circles", element: <CirclesPage /> },
    ],
  },
]);

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>

  );
}
