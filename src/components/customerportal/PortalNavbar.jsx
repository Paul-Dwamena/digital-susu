import { useState } from "react";

export default function PortalNavbar() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const tabs = ["Dashboard", "Circles", "Reports", "Disputes"];

  return (
    <div className="flex gap-6 flex-wrap">
      {tabs.map((tab) => (
        <div
          key={tab}
          className="flex flex-col items-center cursor-pointer"
          onClick={() => setActiveTab(tab)}
        >
          <span
            className={`text-gray-600 font-medium ${
              activeTab === tab ? "text-green-600" : "text-gray-600"
            }`}
          >
            {tab}
          </span>
          {/* Green bar under active link */}
          <div
            className={`h-1 w-full mt-1 rounded-full transition-all duration-300 ${
              activeTab === tab ? "bg-green-600" : "bg-transparent"
            }`}
          />
        </div>
      ))}
    </div>
  );
}
