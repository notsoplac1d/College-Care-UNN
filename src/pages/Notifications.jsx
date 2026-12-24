import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BellOff,
  BellRing,
  Trash2,
  Info,
  Calendar,
  ShieldCheck,
} from "lucide-react";

export default function Notifications({ student }) {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("unn_notifications_list");
    return saved ? JSON.parse(saved) : [];
  });

  const [permission, setPermission] = useState(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      return Notification.permission;
    }
    return "default";
  });

  useEffect(() => {
    const unread = notifications.filter((n) => n.unread).length;
    localStorage.setItem("unn_unread_notifs", String(unread));
    localStorage.setItem(
      "unn_notifications_list",
      JSON.stringify(notifications),
    );
  }, [notifications]);

  const handleEnablePush = async () => {
    if (!("Notification" in window)) {
      alert("Your browser does not support push notifications.");
      return;
    }

    const result = await Notification.requestPermission();
    setPermission(result);

    if (result === "granted") {
      new Notification("College-Care UNN Alerts Active! 🦁", {
        body: `Hi ${student.name.split(" ")[0]}, you'll now receive ${student.department} & UNN updates.`,
      });

      setNotifications((prev) => [
        {
          id: Date.now(),
          title: "Push Notifications Enabled",
          body: `You will now get real-time alerts for ${student.department} (${student.level}) & UNN notices.`,
          time: "Just now",
          unread: true,
          type: "info",
        },
        ...prev,
      ]);
    }
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const toggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    );
  };

  return (
    <div className="p-5 space-y-5">
      <div className="pt-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            aria-label="Back to dashboard"
            className="p-2 bg-white rounded-xl border border-gray-200 text-gray-700 active:scale-95 transition"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
            <p className="text-xs text-gray-500">
              {student.department} • {student.level}
            </p>
          </div>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={clearAll}
            className="text-xs font-semibold text-gray-500 hover:text-red-600 flex items-center gap-1"
          >
            <Trash2 size={14} />
            <span>Clear all</span>
          </button>
        )}
      </div>

      {permission !== "granted" ? (
        <div className="bg-emerald-900 text-white p-4 rounded-2xl shadow-md space-y-3">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-white/15 rounded-xl shrink-0">
              <BellRing size={20} className="text-emerald-300" />
            </div>
            <div>
              <h2 className="text-sm font-bold">Turn On Phone Alerts</h2>
              <p className="text-xs text-emerald-100/90 mt-0.5 leading-relaxed">
                Get instant alerts on your phone for lecture venue changes, exam
                timetables, and UNN deadlines.
              </p>
            </div>
          </div>

          <button
            onClick={handleEnablePush}
            className="w-full bg-white text-emerald-900 font-bold text-xs py-3 rounded-xl shadow-sm active:scale-95 transition"
          >
            {permission === "denied"
              ? "Notifications Blocked (Enable in Browser Settings)"
              : "Allow College-Care to Send Notifications"}
          </button>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-2xl flex items-center gap-2.5 text-xs text-emerald-900">
          <ShieldCheck size={18} className="text-emerald-700 shrink-0" />
          <span className="font-medium">
            Phone push notifications are enabled for your account.
          </span>
        </div>
      )}

      {notifications.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow-sm space-y-2.5">
          <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto">
            <BellOff size={22} />
          </div>
          <h3 className="text-sm font-bold text-gray-900">No notifications</h3>
          <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
            You’re all caught up! Updates from {student.department}, your{" "}
            {student.level} chat, and UNN admin will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleRead(item.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                item.unread
                  ? "bg-white border-emerald-300 shadow-sm"
                  : "bg-gray-100/60 border-gray-200 opacity-80"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {item.type === "academic" ? (
                    <Calendar size={15} className="text-emerald-700 shrink-0" />
                  ) : (
                    <Info size={15} className="text-blue-600 shrink-0" />
                  )}
                  <h3 className="text-xs font-bold text-gray-900">
                    {item.title}
                  </h3>
                </div>
                {item.unread && (
                  <span className="w-2 h-2 bg-emerald-600 rounded-full shrink-0 mt-1"></span>
                )}
              </div>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                {item.body}
              </p>
              <p className="text-[10px] text-gray-400 mt-2">{item.time}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
