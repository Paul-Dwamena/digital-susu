import { useState, useEffect, useRef } from "react";
import { Bell, X } from "lucide-react";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const dropdownRef = useRef();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Payment Received",
      message: "You received ₵200 from Kwame.",
      time: "2 mins ago",
      read: false,
    },
    {
      id: 2,
      title: "Withdrawal Processed",
      message: "Your withdrawal request has been approved.",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      title: "Reminder",
      message: "Your susu payment is due tomorrow.",
      time: "Yesterday",
      read: true,
    },
    {
      id: 4,
      title: "Reminder",
      message: "Your susu payment is due tomorrow.",
      time: "Yesterday",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () =>
    setNotifications(notifications.map((n) => ({ ...n, read: true })));

  const deleteAll = () => setNotifications([]);

  const deleteOne = (id) =>
    setNotifications(notifications.filter((n) => n.id !== id));

  const openMessage = (notif) => {
    setSelected(notif);
    setOpen(false);
    setNotifications(
      notifications.map((n) =>
        n.id === notif.id ? { ...n, read: true } : n
      )
    );
  };

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell */}
      <div onClick={() => setOpen(!open)} className="relative cursor-pointer">
        <Bell size={22} className="text-gray-700" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {unreadCount}
          </span>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div
          className="
            fixed sm:absolute
            top-16 sm:top-auto
            left-1/2 sm:left-auto
            -translate-x-1/2 sm:translate-x-0
            sm:right-0
            w-[95%] sm:w-80
            bg-white
            shadow-2xl
            rounded-xl
            border
            overflow-hidden
            z-50
            animate-in fade-in zoom-in-95
          "
        >
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <h2 className="font-semibold text-lg">Notifications</h2>
            <div className="flex gap-3 text-xs">
              <button
                onClick={markAllRead}
                className="text-green-600 hover:underline"
              >
                Read all
              </button>
              <button
                onClick={deleteAll}
                className="text-red-500 hover:underline"
              >
                Delete all
              </button>
            </div>
          </div>

          {/* List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 && (
              <p className="text-center text-gray-400 py-6">
                No notifications
              </p>
            )}

            {notifications.map((notif, index) => (
              <div
                key={notif.id}
                onClick={() => openMessage(notif)}
                className={`
                  px-4 py-3 cursor-pointer transition
                  ${
                    index !== notifications.length - 1
                      ? "border-b"
                      : ""
                  }
                  ${
                    notif.read
                      ? "bg-white opacity-70"
                      : "bg-green-50 border-l-4 border-green-600 hover:bg-green-100"
                  }
                `}
              >
                <div className="flex justify-between items-start">
                  <div className="pr-3">
                    <h3 className="font-medium text-sm">
                      {notif.title}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                      {notif.message}
                    </p>
                    <span className="text-xs text-gray-400">
                      {notif.time}
                    </span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteOne(notif.id);
                    }}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[999] px-4">
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl p-6 relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
            >
              <X size={18} />
            </button>

            <h2 className="text-lg font-semibold mb-2">
              {selected.title}
            </h2>

            <p className="text-gray-600 mb-6">
              {selected.message}
            </p>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">
                {selected.time}
              </span>

              <button
                onClick={() => {
                  deleteOne(selected.id);
                  setSelected(null);
                }}
                className="bg-red-500 text-white px-4 py-1 rounded-lg text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
