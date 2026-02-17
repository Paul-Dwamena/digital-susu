import { useNavigate } from "react-router-dom";

export default function PortalNavbar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();
  const tabs = ["Dashboard", "Circles", "Reports", "Disputes"];

  const handleTabClick = (tab) => {
    setActiveTab(tab);

    // Navigate based on tab
    switch (tab) {
      case "Dashboard":
        navigate("/dashboard");
        break;
      case "Circles":
        navigate("/dashboard/");
        break;
      case "Reports":
        navigate("/dashboard/");
        break;
      case "Disputes":
        navigate("/dashboard/");
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex gap-6 flex-wrap">
      {tabs.map((tab) => (
        <div
          key={tab}
          className="flex flex-col items-center cursor-pointer"
          onClick={() => handleTabClick(tab)}
        >
          <span
            className={`text-gray-600 font-medium ${
              activeTab === tab ? "text-green-600" : "text-gray-600"
            }`}
          >
            {tab}
          </span>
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
