
import { useEffect, useState } from "react";
import { getPublishedNews } from "../../services/newsService";
import { getAdminDetails } from "../../services/adminAuth";
import {
  createSocialPost,
  getSocialSettings,
} from "../../services/socialMediaService";

function SocialMediaPostForm() {
  const admin = getAdminDetails();

  const [articles, setArticles] = useState([]);
  const [settings, setSettings] = useState({});
  const [articleId, setArticleId] = useState("");
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [platforms, setPlatforms] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setArticles(getPublishedNews());
    setSettings(getSocialSettings());
  }, []);

  const togglePlatform = (platform) => {
    setPlatforms((current) =>
      current.includes(platform)
        ? current.filter((item) => item !== platform)
        : [...current, platform]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const article = articles.find((item) => item.id === articleId);

      createSocialPost({
        article,
        platforms,
        caption,
        hashtags: hashtags
          .split(/\s+/)
          .map((tag) => tag.replace(/^#/, "").trim())
          .filter(Boolean),
        createdBy: admin?.name || "Admin",
      });

      setMessage("Post added to the local demo queue.");
      setArticleId("");
      setCaption("");
      setHashtags("");
      setPlatforms([]);
    } catch (err) {
      setError(err.message);
    }
  };

  const available = [
    ["facebook", "Facebook"],
    ["instagram", "Instagram"],
    ["x", "X"],
    ["linkedin", "LinkedIn"],
    ["youtube", "YouTube"],
  ].filter(([key]) => settings[key]);

  return (
    <form onSubmit={handleSubmit} className="bg-white border rounded-xl p-5 space-y-5">
      <h2 className="text-xl font-bold">Create Social Media Post</h2>

      {error && <p className="bg-red-50 text-red-700 p-3 rounded">{error}</p>}
      {message && <p className="bg-green-50 text-green-700 p-3 rounded">{message}</p>}

      <div>
        <label className="block font-semibold mb-2">Published article</label>
        <select
          required
          value={articleId}
          onChange={(e) => {
            const selected = articles.find((item) => item.id === e.target.value);
            setArticleId(e.target.value);
            setCaption(selected?.description || selected?.title || "");
          }}
          className="w-full border rounded-lg p-3"
        >
          <option value="">Select an article</option>
          {articles.map((article) => (
            <option key={article.id} value={article.id}>{article.title}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold mb-2">Caption</label>
        <textarea
          rows="4"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="w-full border rounded-lg p-3"
          placeholder="Write your social media caption"
        />
      </div>

      <div>
        <label className="block font-semibold mb-2">Hashtags</label>
        <input
          value={hashtags}
          onChange={(e) => setHashtags(e.target.value)}
          className="w-full border rounded-lg p-3"
          placeholder="#DIGITALY #News #India"
        />
      </div>

      <div>
        <p className="font-semibold mb-3">Select platforms</p>
        {available.length === 0 && (
          <p className="text-sm text-slate-500">
            Enable platforms in Social Media Settings first.
          </p>
        )}

        <div className="flex flex-wrap gap-4">
          {available.map(([key, label]) => (
            <label key={key} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={platforms.includes(key)}
                onChange={() => togglePlatform(key)}
                className="accent-red-600"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={!articleId || platforms.length === 0}
        className="bg-red-600 disabled:opacity-40 text-white rounded-lg px-5 py-3 font-semibold"
      >
        Add to Demo Queue
      </button>
    </form>
  );
}

export default SocialMediaPostForm;
