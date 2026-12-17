import { useState, useEffect } from "react";
import {
  MessageSquare,
  Users,
  Send,
  HelpCircle,
  ThumbsUp,
  ShieldAlert,
} from "lucide-react";

export default function Spaces({ student }) {
  const [activeTab, setActiveTab] = useState("chat");
  const chatKey = `unn_chat_${student.level}`;
  const forumKey = `unn_forum_${student.department}`;

  // Level Chat State
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(chatKey);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        sender: "Chioma (Class Rep)",
        text: `Welcome to the official ${student.level} student lounge! Drop updates on lectures & venues here.`,
        time: "09:15 AM",
        isMe: false,
      },
      {
        id: 2,
        sender: "Emeka N.",
        text: "Has GSP 101 venue changed from Princess Alexandra Auditorium today?",
        time: "09:22 AM",
        isMe: false,
      },
    ];
  });

  const [newMessage, setNewMessage] = useState("");

  // Departmental Forum State
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem(forumKey);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 101,
        author: "Kelechi (400L Mentor)",
        tag: "Study Guide",
        title: `Best way to prepare for ${student.department} practicals & exams`,
        body: "Start solving past questions early and form a 3-person study group at Nnamdi Azikiwe Library.",
        likes: 14,
        replies: 3,
      },
      {
        id: 102,
        author: "Adaeze O.",
        tag: "Course Reg",
        title:
          "Do we need Course Adviser signature before submitting course form?",
        body: "Yes! Print 3 copies after online registration and take them to your departmental office.",
        likes: 9,
        replies: 2,
      },
    ];
  });

  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [showPostForm, setShowPostForm] = useState(false);

  useEffect(() => {
    localStorage.setItem(chatKey, JSON.stringify(messages));
  }, [messages, chatKey]);

  useEffect(() => {
    localStorage.setItem(forumKey, JSON.stringify(posts));
  }, [posts, forumKey]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: student.name.split(" ")[0],
        text: newMessage.trim(),
        time: now,
        isMe: true,
      },
    ]);
    setNewMessage("");
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim()) return;

    setPosts((prev) => [
      {
        id: Date.now(),
        author: `${student.name.split(" ")[0]} (${student.level})`,
        tag: "Question",
        title: newPostTitle.trim(),
        body: newPostBody.trim(),
        likes: 1,
        replies: 0,
      },
      ...prev,
    ]);
    setNewPostTitle("");
    setNewPostBody("");
    setShowPostForm(false);
  };

  const handleLikePost = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post,
      ),
    );
  };

  return (
    <div className="p-5 space-y-4">
      {/* Header */}
      <div className="pt-2">
        <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
          {student.department} • {student.level}
        </span>
        <h1 className="text-xl font-bold text-gray-900">Campus Spaces</h1>
      </div>

      {/* Mode Switcher Tabs */}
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

      {/* TAB 1: LEVEL LIVE CHAT */}
      {activeTab === "chat" && (
        <div className="space-y-3">
          <div className="bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl flex items-center justify-between text-[11px] text-emerald-900">
            <span>Verified {student.level} Room • Moderated</span>
            <span className="font-bold text-emerald-700">● 42 Online</span>
          </div>

          {/* Chat Feed */}
          <div className="space-y-3 max-h-[52vh] overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.isMe ? "items-end" : "items-start"}`}
              >
                <span className="text-[10px] text-gray-400 mb-1 px-1">
                  {msg.sender} • {msg.time}
                </span>
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    msg.isMe
                      ? "bg-emerald-800 text-white rounded-br-sm"
                      : "bg-white border border-gray-200 text-gray-800 rounded-bl-sm shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Send Message Box */}
          <form onSubmit={handleSendMessage} className="flex gap-2 pt-2">
            <input
              type="text"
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
      )}

      {/* TAB 2: DEPARTMENTAL SPECIALIZED FORUM */}
      {activeTab === "forum" && (
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-bold text-gray-800">
              {student.department} Q&A
            </h2>
            <button
              onClick={() => setShowPostForm(!showPostForm)}
              className="bg-emerald-800 text-white text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1"
            >
              <HelpCircle size={14} />
              <span>Ask Question</span>
            </button>
          </div>

          {showPostForm && (
            <form
              onSubmit={handleCreatePost}
              className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-3"
            >
              <input
                type="text"
                required
                placeholder="Question title (e.g. COS 101 textbook?)"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
              />
              <textarea
                rows="3"
                required
                placeholder="Write details for seniors & classmates..."
                value={newPostBody}
                onChange={(e) => setNewPostBody(e.target.value)}
                className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
              ></textarea>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-800 text-white text-xs font-bold py-2.5 rounded-xl"
                >
                  Post to Forum
                </button>
                <button
                  type="button"
                  onClick={() => setShowPostForm(false)}
                  className="px-4 py-2.5 text-xs text-gray-600 bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Forum Threads */}
          <div className="space-y-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                    {post.tag}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    {post.author}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-gray-900">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {post.body}
                </p>
                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <button
                    onClick={() => handleLikePost(post.id)}
                    className="flex items-center gap-1 hover:text-emerald-700 font-medium"
                  >
                    <ThumbsUp size={14} />
                    <span>{post.likes} Helpful</span>
                  </button>
                  <button
                    onClick={() =>
                      alert("Post flagged for departmental moderator review.")
                    }
                    className="flex items-center gap-1 text-gray-400 hover:text-red-600"
                  >
                    <ShieldAlert size={14} />
                    <span>Report</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
