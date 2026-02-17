// components/customerportal/DashboardLayout.jsx
import { Outlet, useNavigate } from "react-router-dom";
import { Search, Bell, Settings } from "lucide-react";
import PortalNavbar from "./PortalNavbar";
import DashboardFooter from "./DashboardFooter";
import NotificationBell from "./Notification";

export default function DashboardLayout() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* ================= NAVBAR ================= */}
            <div className="bg-white md:px-8 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-sm gap-4 sm:gap-6">
                <h1
                    onClick={() => navigate("/dashboard")}
                    className="text-xl font-bold text-green-700 cursor-pointer"
                >
                    Digital Susu
                </h1>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 w-full sm:w-auto">
                    <PortalNavbar />

                    <div className="relative w-full sm:w-64">
                        <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                        <input
                            className="pl-10 pr-4 py-2 border rounded-lg bg-gray-50 w-full"
                            placeholder="Search"
                        />
                    </div>

                    <div className="flex gap-3">
                        {/* <div className="relative">
                            <Bell size={20} className="text-gray-600 cursor-pointer" />
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                                3
                            </span>
                        </div> */}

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
            <div className="flex-1 p-6 sm:p-10">
                <Outlet />
            </div>

            <DashboardFooter />
        </div>
    );
}
