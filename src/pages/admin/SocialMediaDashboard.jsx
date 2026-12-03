
import { useEffect, useState } from "react";
import {
  getSocialPosts,
  updateSocialPostStatus,
  deleteSocialPost,
} from "../../services/socialMediaService";

function SocialMediaDashboard() {
  const [posts, setPosts] = useState([]);

  const refresh = () => setPosts(getSocialPosts());

  useEffect(() => {
    refresh();

    const listener = () => refresh();
    window.addEventListener("digitaly-storage", listener);

    return () => window.removeEventListener("digitaly-storage", listener);
  }, []);

  const handleDemoPublish = (id) => {
    const confirmed = window.confirm(
      "This only changes the local demo status. It will not publish externally. Continue?"
    );

    if (!confirmed) return;

    updateSocialPostStatus(id, "published_demo");
    refresh();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this queued post?")) return;
    deleteSocialPost(id);
    refresh();
  };

  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold">Social Media Dashboard</h1>
      <p className="text-slate-500 mt-2 mb-6">
        View posts queued from published DIGITALY articles.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {[
          ["Total Posts", posts.length],
          ["Queued", posts.filter((p) => p.status === "queued").length],
          ["Demo Published", posts.filter((p) => p.status === "published_demo").length],
        ].map(([label, value]) => (
          <div key={label} className="bg-white border rounded-xl p-5">
            <p className="text-slate-500 text-sm">{label}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white border rounded-xl p-5">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="font-bold text-lg">{post.articleTitle}</h2>
                <p className="text-xs text-slate-500 mt-1">
                  {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs h-fit">
                {post.status}
              </span>
            </div>

            <p className="mt-4 text-slate-700">{post.caption}</p>

            {post.hashtags?.length > 0 && (
              <p className="text-blue-600 mt-2">
                {post.hashtags.map((tag) => `#${tag}`).join(" ")}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mt-4">
              {post.platforms.map((platform) => (
                <span key={platform} className="bg-slate-100 rounded px-3 py-1 text-sm">
                  {platform}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-5">
              {post.status === "queued" && (
                <button
                  onClick={() => handleDemoPublish(post.id)}
                  className="bg-green-600 text-white rounded-lg px-4 py-2"
                >
                  Mark Demo Published
                </button>
              )}

              <button
                onClick={() => handleDelete(post.id)}
                className="border border-red-300 text-red-600 rounded-lg px-4 py-2"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <div className="bg-white border rounded-xl p-10 text-center text-slate-500">
            No social media posts have been queued.
          </div>
        )}
      </div>
    </div>
  );
}

export default SocialMediaDashboard;
