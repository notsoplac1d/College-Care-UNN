import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { Send } from "lucide-react";

export default function LevelChat({ student }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;

    const fetchMessages = async () => {
      const { data } = await supabase
        .from("level_messages")
        .select("*")
        .eq("level", student.level)
        .order("created_at", { ascending: true })
        .limit(50);
      if (data) setMessages(data);
    };

    fetchMessages();

    const channel = supabase
      .channel(`room-${student.level}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "level_messages",
          filter: `level=eq.${student.level}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [student.level]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !supabase) return;

    const textToSend = newMessage.trim();
    setNewMessage("");

    await supabase.from("level_messages").insert([
      {
        level: student.level,
        sender_name: student.name.split(" ")[0],
        sender_reg: student.regNo,
        text: textToSend,
      },
    ]);
  };

  return (
    <div className="space-y-3">
      <div className="bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl flex items-center justify-between text-[11px] text-emerald-900">
        <span>Live Cloud Room • {student.level}</span>
        <span className="font-bold text-emerald-700">● Live Sync</span>
      </div>

      <div className="space-y-3 max-h-[52vh] overflow-y-auto pr-1">
        {messages.length === 0 ? (
          <p className="text-center text-xs text-gray-400 py-8">
            No messages in {student.level} yet. Say hello to your mates!
          </p>
        ) : (
          messages.map((msg) => {
            const isMe = msg.sender_reg === student.regNo;
            const timeLabel = new Date(msg.created_at).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
              >
                <span className="text-[10px] text-gray-400 mb-1 px-1">
                  {msg.sender_name} • {timeLabel}
                </span>
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    isMe
                      ? "bg-emerald-800 text-white rounded-br-sm"
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={handleSendMessage} className="flex gap-2 pt-2">
        <input
          type="text"
          maxLength={500}
          placeholder={`Message ${student.level} mates...`}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1 text-base px-4 py-3 rounded-2xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="bg-emerald-800 text-white px-4 rounded-2xl flex items-center justify-center active:scale-95 transition"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
