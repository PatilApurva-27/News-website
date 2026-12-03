
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiGlobe,
  FiSave,
  FiSend,
  FiAlertCircle,
} from "react-icons/fi";

import useAdmin from "../../hooks/useAdmin";
import {
  addNews,
  submitArticle,
} from "../../services/newsService";

function AddInternationalArticle() {
  const navigate = useNavigate();
  const { admin } = useAdmin();

  const [form, setForm] = useState({
    title: "",
    category: "World",
    author: admin?.name || "",
    description: "",
    content: "",
    image: "",
    country: "",
    sourceName: "",
    sourceUrl: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event, submitForReview) => {
    event.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.author.trim() ||
      !form.description.trim() ||
      !form.content.trim() ||
      !form.country.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.sourceUrl.trim()) {
      try {
        new URL(form.sourceUrl);
      } catch {
        setError("Please enter a valid source URL.");
        return;
      }
    }

    try {
      setSaving(true);

      const articleData = {
        ...form,
        title: form.title.trim(),
        author: form.author.trim(),
        description: form.description.trim(),
        content: form.content.trim(),
        country: form.country.trim(),
        sourceName: form.sourceName.trim(),
        sourceUrl: form.sourceUrl.trim(),
        image: form.image.trim(),
        region: "international",
        newsType: "international",
      };

      const createdArticle = addNews(articleData, admin);
      if (submitForReview) {
        submitArticle(createdArticle.id, admin);
      }

      navigate("/admin/articles", {
        replace: true,
        state: {
          message: submitForReview
            ? "International article submitted for review."
            : "International article saved as draft.",
        },
      });
    } catch (saveError) {
      console.error("International article save failed:", saveError);

      setError(
        saveError?.response?.data?.message ||
          saveError?.message ||
          "Unable to save the international article. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      {/* PAGE HEADER */}
      <div>
        <div className="flex items-center gap-3">
          <FiGlobe className="text-red-600" size={26} />

          <h1 className="text-2xl font-bold text-slate-900">
            Add International Article
          </h1>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Create an international news article for the DIGITALY news desk.
        </p>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <FiAlertCircle className="mt-0.5 shrink-0" size={17} />
          <span>{error}</span>
        </div>
      )}

      {/* ARTICLE FORM */}
      <form className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

        {/* TITLE */}
        <div>
          <label
            htmlFor="title"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Article Title *
          </label>

          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={updateField}
            placeholder="Enter international news headline"
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        {/* CATEGORY AND COUNTRY */}
        <div className="grid gap-4 sm:grid-cols-2">

          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Category *
            </label>

            <select
              id="category"
              name="category"
              value={form.category}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            >
              {[
                "World",
                "Business",
                "Technology",
                "Culture",
                "Science",
                "Opinion",
              ].map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="country"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Country *
            </label>

            <input
              id="country"
              name="country"
              type="text"
              value={form.country}
              onChange={updateField}
              placeholder="Country related to the news"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* AUTHOR AND IMAGE */}
        <div className="grid gap-4 sm:grid-cols-2">

          <div>
            <label
              htmlFor="author"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Author *
            </label>

            <input
              id="author"
              name="author"
              type="text"
              value={form.author}
              onChange={updateField}
              placeholder="Enter author name"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label
              htmlFor="image"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Image URL
            </label>

            <input
              id="image"
              name="image"
              type="url"
              value={form.image}
              onChange={updateField}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div>
          <label
            htmlFor="description"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Description *
          </label>

          <textarea
            id="description"
            name="description"
            rows={3}
            value={form.description}
            onChange={updateField}
            placeholder="Write a short summary of the article"
            required
            className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-red-500"
          />
        </div>

        {/* CONTENT */}
        <div>
          <label
            htmlFor="content"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Article Content *
          </label>

          <textarea
            id="content"
            name="content"
            rows={10}
            value={form.content}
            onChange={updateField}
            placeholder="Write the complete international news article..."
            required
            className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-red-500"
          />
        </div>

        {/* SOURCE DETAILS */}
        <div className="grid gap-4 sm:grid-cols-2">

          <div>
            <label
              htmlFor="sourceName"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Source Name
            </label>

            <input
              id="sourceName"
              name="sourceName"
              type="text"
              value={form.sourceName}
              onChange={updateField}
              placeholder="Enter news source name"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label
              htmlFor="sourceUrl"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Source URL
            </label>

            <input
              id="sourceUrl"
              name="sourceUrl"
              type="url"
              value={form.sourceUrl}
              onChange={updateField}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5">

          <button
            type="button"
            disabled={saving}
            onClick={(event) => handleSubmit(event, false)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiSave size={17} />
            Save Draft
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={(event) => handleSubmit(event, true)}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiSend size={17} />

            {saving ? "Saving..." : "Submit for Review"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddInternationalArticle;
