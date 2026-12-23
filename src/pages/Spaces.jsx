import { useState } from "react";
import { MessageSquare, Users } from "lucide-react";
import LevelChat from "../components/LevelChat";
import DeptForum from "../components/DeptForum";

export default function Spaces({ student }) {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <div className="p-5 space-y-4">
      <div className="pt-2">
        <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
          {student.department} • {student.level}
        </span>
        <h1 className="text-xl font-bold text-gray-900">Campus Spaces</h1>
      </div>

      <div className="grid grid-cols-2 bg-gray-200/80 p-1 rounded-2xl">
        <button
          onClick={() => setActiveTab("chat")}
          className={`py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
            activeTab === "chat"
              ? "bg-white text-emerald-900 shadow-sm"
              : "text-gray-600"
          }`}
        >
          <Users size={15} />
          <span>{student.level} Live Chat</span>
        </button>
        <button
          onClick={() => setActiveTab("forum")}
          className={`py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition ${
            activeTab === "forum"
              ? "bg-white text-emerald-900 shadow-sm"
              : "text-gray-600"
          }`}
        >
          <MessageSquare size={15} />
          <span>Dept Forum</span>
        </button>
      </div>

      {activeTab === "chat" ? (
        <LevelChat student={student} />
      ) : (
        <DeptForum student={student} />
      )}
    </div>
  );
}
