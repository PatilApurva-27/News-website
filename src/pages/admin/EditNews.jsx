
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiSave, FiAlertCircle } from "react-icons/fi";

import {
  getNewsById,
  updateNews,
} from "../../services/newsService";
import { getAdminDetails } from "../../services/adminAuth";

const categories = [
  "World",
  "India",
  "Politics",
  "Business",
  "Technology",
  "Sports",
  "Entertainment",
  "Science",
  "Health",
  "Education",
  "Culture",
  "Lifestyle",
  "Opinion",
  "In Pictures",
  "Longform",
];

const languages = [
  "English",
  "Hindi",
  "Tamil",
  "Marathi",
  "Filipino",
  "Malay",
  "Indonesian",
];

const initialForm = {
  title: "",
  slug: "",
  category: "World",
  region: "India",
  author: "",
  description: "",
  content: "",
  image: "",
  videoUrl: "",
  hashtags: "",
  source: "",
  language: "English",
  status: "Draft",
};

function EditNews() {
  const { id } = useParams();
  const navigate = useNavigate();
  const admin = getAdminDetails();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load the selected article from the API
  useEffect(() => {
    let isMounted = true;

    const loadArticle = async () => {
      try {
        setLoading(true);
        setError("");

        const article = await getNewsById(id);

        if (!article || typeof article !== "object") {
          throw new Error("Article not found.");
        }

        const isSenior = ["super_admin", "chief_editor"].includes(admin?.role);
        const isOwner = String(article.authorId) === String(admin?.id);
        if (!isSenior && !isOwner) {
          throw new Error("You can only edit your own articles.");
        }

        if (!isMounted) return;

        setForm({
          ...initialForm,
          ...article,
          title: article.title || "",
          slug: article.slug || "",
          category: article.category || "World",
          region: article.region || "India",
          author: article.author || "",
          description: article.description || "",
          content: article.content || "",
          image: article.image || "",
          videoUrl: article.videoUrl || "",
          hashtags: Array.isArray(article.hashtags)
            ? article.hashtags.join(", ")
            : article.hashtags || "",
          source: article.source || "",
          language: article.language || "English",
          status: article.status || "Draft",
        });
      } catch (err) {
        console.error("Load article error:", err);

        if (isMounted) {
          setError(
            "Unable to load this article. Please check the article ID and try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadArticle();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Handle form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save edited article
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.title.trim() ||
      !form.category.trim() ||
      !form.description.trim() ||
      !form.content.trim()
    ) {
      setError(
        "Please fill in the article title, category, description and content."
      );
      setSuccess("");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updatedArticle = {
        ...form,
        title: form.title.trim(),
        slug: form.slug.trim(),
        category: form.category,
        region: form.region,
        author: form.author.trim(),
        description: form.description.trim(),
        content: form.content.trim(),
        image: form.image.trim(),
        videoUrl: form.videoUrl.trim(),
        hashtags: form.hashtags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        source: form.source.trim(),
        language: form.language,
        status: form.status,
        updatedAt: new Date().toISOString(),
      };

      // Update the existing article, not create a new one
      await updateNews(id, updatedArticle, admin);

      setSuccess("Article updated successfully.");

      // Return to News Management after saving
      setTimeout(() => {
        navigate("/admin/articles");
      }, 1000);
    } catch (err) {
      console.error("Update article error:", err);
      setError("Unable to update the article. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl bg-white p-10 text-center text-gray-500 shadow-sm">
        Loading article details...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Page header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Edit News
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update the article information and save your changes.
          </p>
        </div>

        <Link
          to="/admin/articles"
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
        >
          <FiArrowLeft />
          Back to News
        </Link>
      </div>

      {/* Error message */}
      {error && (
        <div className="mb-5 flex items-start gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-700">
          <FiAlertCircle className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Success message */}
      {success && (
        <div className="mb-5 rounded-lg bg-green-50 p-4 text-sm font-medium text-green-700">
          {success}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:p-7"
      >
        {/* Title */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Article Title *
          </label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter article title"
            className="w-full rounded-lg border border-gray-300 p-3 text-gray-800 outline-none focus:border-red-700"
            required
          />
        </div>

        {/* Slug and author */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Article Slug
            </label>

            <input
              type="text"
              name="slug"
              value={form.slug}
              onChange={handleChange}
              placeholder="article-url-slug"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Author
            </label>

            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Author name"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            />
          </div>
        </div>

        {/* Category, region, language and status */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Category *
            </label>

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Region
            </label>

            <select
              name="region"
              value={form.region}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            >
              <option value="India">India</option>
              <option value="International">International</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Language
            </label>

            <select
              name="language"
              value={form.language}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            >
              {languages.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Article Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            >
              <option value="Draft">Draft</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Published">Published</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Short Description *
          </label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            placeholder="Enter a short description"
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            required
          />
        </div>

        {/* Content */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Article Content *
          </label>

          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows="10"
            placeholder="Write your complete article..."
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            required
          />
        </div>

        {/* Image and video */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Image URL
          </label>

          <input
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
          />

          {form.image && (
            <img
              src={form.image}
              alt="Article preview"
              className="mt-3 h-40 w-56 rounded-lg border object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Video URL
          </label>

          <input
            type="url"
            name="videoUrl"
            value={form.videoUrl}
            onChange={handleChange}
            placeholder="https://example.com/video"
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
          />
        </div>

        {/* Hashtags and source */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Hashtags
            </label>

            <input
              type="text"
              name="hashtags"
              value={form.hashtags}
              onChange={handleChange}
              placeholder="news, india, technology"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            />

            <p className="mt-1 text-xs text-gray-400">
              Separate hashtags with commas.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Source
            </label>

            <input
              type="text"
              name="source"
              value={form.source}
              onChange={handleChange}
              placeholder="Enter news source"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-red-700"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
          <Link
            to="/admin/articles"
            className="rounded-lg bg-gray-200 px-6 py-3 text-center font-semibold text-gray-700 transition hover:bg-gray-300"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-lg bg-red-800 px-6 py-3 font-semibold text-white transition hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiSave />
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditNews;
