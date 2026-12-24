import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { HelpCircle, ThumbsUp, MessageCircle, Award, Send } from "lucide-react";

const isSeniorLevel = (lvl = "") =>
  lvl.includes("400") || lvl.includes("500") || lvl.includes("600");

export default function DeptForum({ student }) {
  const [posts, setPosts] = useState([]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [showPostForm, setShowPostForm] = useState(false);

  const [openPostId, setOpenPostId] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    if (!supabase) return;

    const fetchPosts = async () => {
      const { data } = await supabase
        .from("forum_posts")
        .select("*")
        .eq("department", student.department)
        .order("created_at", { ascending: false })
        .limit(30);
      if (data) setPosts(data);
    };

    fetchPosts();

    const forumChannel = supabase
      .channel(`forum-${student.department}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "forum_posts",
          filter: `department=eq.${student.department}`,
        },
        () => fetchPosts(),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(forumChannel);
    };
  }, [student.department]);

  useEffect(() => {
    if (!supabase || !openPostId) return;

    const fetchReplies = async () => {
      const { data } = await supabase
        .from("forum_replies")
        .select("*")
        .eq("post_id", openPostId)
        .order("created_at", { ascending: true });
      if (data) setReplies(data);
    };

    fetchReplies();

    const replyChannel = supabase
      .channel(`replies-${openPostId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "forum_replies",
          filter: `post_id=eq.${openPostId}`,
        },
        (payload) => {
          setReplies((prev) => [...prev, payload.new]);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(replyChannel);
    };
  }, [openPostId]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim() || !supabase) return;

    await supabase.from("forum_posts").insert([
      {
        department: student.department,
        author: `${student.name.split(" ")[0]} (${student.level})`,
        tag: isSeniorLevel(student.level) ? "Mentor Guide" : "Question",
        title: newPostTitle.trim(),
        body: newPostBody.trim(),
        likes: 1,
      },
    ]);

    setNewPostTitle("");
    setNewPostBody("");
    setShowPostForm(false);
  };

  const handleAddReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !openPostId || !supabase) return;

    const text = replyText.trim();
    setReplyText("");

    await supabase.from("forum_replies").insert([
      {
        post_id: openPostId,
        author_name: student.name.split(" ")[0],
        author_level: student.level,
        body: text,
      },
    ]);
  };

  const handleLikePost = async (post) => {
    if (!supabase) return;
    await supabase
      .from("forum_posts")
      .update({ likes: post.likes + 1 })
      .eq("id", post.id);
  };

  return (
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
            maxLength={150}
            placeholder="Question title"
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
            className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
          />
          <textarea
            rows="3"
            required
            maxLength={1500}
            placeholder="Write details for seniors & classmates..."
            value={newPostBody}
            onChange={(e) => setNewPostBody(e.target.value)}
            className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
          />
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

      <div className="space-y-3">
        {posts.length === 0 ? (
          <p className="text-center text-xs text-gray-400 py-8">
            No questions in {student.department} yet. Start the first
            discussion!
          </p>
        ) : (
          posts.map((post) => {
            const authorIsMentor = isSeniorLevel(post.author);
            const isThreadOpen = openPostId === post.id;

            return (
              <div
                key={post.id}
                className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                    {post.tag}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {authorIsMentor && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                        <Award size={11} />
                        Senior Mentor
                      </span>
                    )}
                    <span className="text-[11px] text-gray-500">
                      {post.author}
                    </span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-gray-900">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {post.body}
                </p>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <button
                    onClick={() => handleLikePost(post)}
                    className="flex items-center gap-1 hover:text-emerald-700 font-medium"
                  >
                    <ThumbsUp size={14} />
                    <span>{post.likes} Helpful</span>
                  </button>

                  <button
                    onClick={() => {
                      setReplies([]);
                      setOpenPostId(isThreadOpen ? null : post.id);
                    }}
                    className="flex items-center gap-1 text-emerald-800 font-semibold"
                  >
                    <MessageCircle size={14} />
                    <span>
                      {isThreadOpen ? "Hide Replies" : "Reply Thread"}
                    </span>
                  </button>
                </div>

                {isThreadOpen && (
                  <div className="mt-2 pt-3 border-t border-gray-100 bg-gray-50/80 p-3 rounded-xl space-y-2.5">
                    {replies.length === 0 ? (
                      <p className="text-[11px] text-gray-400">
                        No replies yet. Be the first to answer!
                      </p>
                    ) : (
                      replies.map((rep) => {
                        const repIsMentor = isSeniorLevel(rep.author_level);
                        return (
                          <div
                            key={rep.id}
                            className="bg-white p-2.5 rounded-xl border border-gray-200 text-xs space-y-1"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-gray-800">
                                {rep.author_name} ({rep.author_level})
                              </span>
                              {repIsMentor && (
                                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                                  <Award size={10} />
                                  Senior Mentor
                                </span>
                              )}
                            </div>
                            <p className="text-gray-600 leading-relaxed">
                              {rep.body}
                            </p>
                          </div>
                        );
                      })
                    )}

                    <form
                      onSubmit={handleAddReply}
                      className="flex gap-1.5 pt-1"
                    >
                      <input
                        type="text"
                        maxLength={1000}
                        placeholder="Write a helpful reply..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="flex-1 text-base px-3 py-2 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
                      />
                      <button
                        type="submit"
                        aria-label="Send reply"
                        className="bg-emerald-800 text-white px-3 rounded-xl flex items-center justify-center active:scale-95 transition"
                      >
                        <Send size={15} />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
