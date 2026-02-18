import { useState } from "react";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import PortalNavbar from "./PortalNavbar";
import NotificationBell from "./Notification";
import { Search, Settings } from "lucide-react";
import DashboardFooter from "./DashboardFooter";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("Dashboard");

  // If current path is /settings, none of the tabs should be active
  const isSettingsPage = location.pathname.includes("/settings");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* ================= NAVBAR ================= */}
      <div className="bg-white md:px-8 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-sm gap-4 sm:gap-6">
        <h1
          onClick={() => {
            navigate("/dashboard");
            setActiveTab("Dashboard");
          }}
          className="text-xl font-bold text-green-700 cursor-pointer"
        >
          Digital Susu
        </h1>

        <div className="flex flex-col  sm:flex-row items-start sm:items-center gap-3 sm:gap-6 w-full sm:w-auto">
          <PortalNavbar
            activeTab={isSettingsPage ? null : activeTab}
            setActiveTab={setActiveTab}
          />

          <div className="relative w-full">
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              className="pl-10 pr-4 py-2 border rounded-lg bg-gray-50 w-full"
              placeholder="Search"
            />
          </div>

          <div className="flex gap-3 mt-2">
            <NotificationBell />

            <Settings
              onClick={() => navigate("/dashboard/settings")}
              size={20}
              className="text-gray-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* ================= CHILD ROUTES ================= */}
      <div className="flex-1 p-5 sm:p-10">
        <Outlet />
      </div>

      <DashboardFooter />
    </div>
  );
}
