import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { HelpCircle, ThumbsUp, ShieldAlert } from "lucide-react";

export default function DeptForum({ student }) {
  const [posts, setPosts] = useState([]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostBody, setNewPostBody] = useState("");
  const [showPostForm, setShowPostForm] = useState(false);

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
        () => {
          fetchPosts();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(forumChannel);
    };
  }, [student.department]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim() || !supabase) return;

    await supabase.from("forum_posts").insert([
      {
        department: student.department,
        author: `${student.name.split(" ")[0]} (${student.level})`,
        tag: "Question",
        title: newPostTitle.trim(),
        body: newPostBody.trim(),
        likes: 1,
      },
    ]);

    setNewPostTitle("");
    setNewPostBody("");
    setShowPostForm(false);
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
          posts.map((post) => (
            <div
              key={post.id}
              className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {post.tag}
                </span>
                <span className="text-[11px] text-gray-400">{post.author}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900">{post.title}</h3>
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
          ))
        )}
      </div>
    </div>
  );
}
