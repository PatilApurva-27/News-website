
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  addNews,
  submitArticle,
} from "../../services/newsService";

import { getAdminDetails } from "../../services/adminAuth";

import { storageService } from "../../services/storageService";

function AddNews() {
  const navigate = useNavigate();
  const admin = getAdminDetails();

  // --------------------------------------------------
  // LOAD AND NORMALIZE CATEGORIES
  // --------------------------------------------------

  const categories = useMemo(() => {
    const storedCategories = storageService.get(
      storageService.KEYS.CATEGORIES,
      ["World", "Business", "Technology", "Culture", "Science"]
    );

    if (!Array.isArray(storedCategories)) {
      return [
        "World",
        "Business",
        "Technology",
        "Culture",
        "Science",
      ];
    }

    const normalizedCategories = storedCategories
      .map((category) => {
        // If category is already a string
        if (typeof category === "string") {
          return category.trim();
        }

        // If category is an object
        if (category && typeof category === "object") {
          const label =
            category.name ||
            (typeof category.names === "object" ? category.names?.en : category.names) ||
            category.label ||
            category.title ||
            "";
          return String(label).trim();
        }

        return "";
      })
      .filter(Boolean);

    // Remove duplicate category names
    const uniqueCategories = [
      ...new Set(normalizedCategories),
    ];

    return uniqueCategories.length > 0
      ? uniqueCategories
      : [
          "World",
          "Business",
          "Technology",
          "Culture",
          "Science",
        ];
  }, []);

  // --------------------------------------------------
  // FORM STATE
  // --------------------------------------------------

  const [form, setForm] = useState({
    title: "",
    category: "World",
    description: "",
    content: "",
    image: "",
    tagsText: "",
    region: "india",
    language: "en",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  // --------------------------------------------------
  // HANDLE INPUT CHANGE
  // --------------------------------------------------

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // --------------------------------------------------
  // SAVE OR SUBMIT ARTICLE
  // --------------------------------------------------

  const handleSave = (shouldSubmit = false) => {
    setError("");
    setSuccess("");

    if (saving) return;

    if (!admin) {
      setError("Please log in before creating an article.");
      return;
    }

    if (!form.title.trim()) {
      setError("Please enter the article title.");
      return;
    }

    if (!form.content.trim()) {
      setError("Please enter the article content.");
      return;
    }

    try {
      setSaving(true);

      const article = addNews(
        {
          ...form,

          category:
            form.category || categories[0] || "World",

          tags: form.tagsText
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
        },
        admin
      );

      if (shouldSubmit) {
        submitArticle(article.id, admin);

        setSuccess(
          "Article submitted successfully for review."
        );
      } else {
        setSuccess("Article saved as draft.");
      }

      setTimeout(() => {
        navigate("/admin/articles");
      }, 700);
    } catch (err) {
      console.error("Add news error:", err);

      setError(
        err.message || "Could not save article."
      );

      setSaving(false);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">

      {/* PAGE HEADER */}

      <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
        Create News Article
      </h1>

      <p className="mb-6 mt-2 text-slate-500">
        Save your article as a draft or submit it to the
        review team.
      </p>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-red-700">
          {error}
        </div>
      )}

      {/* SUCCESS MESSAGE */}

      {success && (
        <div className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
          {success}
        </div>
      )}

      {/* ARTICLE FORM */}

      <div className="space-y-5 rounded-xl border bg-white p-5 shadow-sm md:p-7">

        {/* TITLE */}

        <div>
          <label
            htmlFor="title"
            className="mb-2 block font-semibold"
          >
            Article title
          </label>

          <input
            id="title"
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
            placeholder="Enter article title"
          />
        </div>

        {/* CATEGORY AND REGION */}

        <div className="grid gap-5 md:grid-cols-2">

          {/* CATEGORY */}

          <div>
            <label
              htmlFor="category"
              className="mb-2 block font-semibold"
            >
              Category
            </label>

            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
            >
              {categories.map((category, index) => (
                <option
                  key={`${category}-${index}`}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* REGION */}

          <div>
            <label
              htmlFor="region"
              className="mb-2 block font-semibold"
            >
              Region
            </label>

            <select
              id="region"
              name="region"
              value={form.region}
              onChange={handleChange}
              className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
            >
              <option value="india">
                India
              </option>

              <option value="international">
                International
              </option>
            </select>
          </div>
        </div>

        {/* DESCRIPTION */}

        <div>
          <label
            htmlFor="description"
            className="mb-2 block font-semibold"
          >
            Short description
          </label>

          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
            placeholder="Write a short summary"
          />
        </div>

        {/* ARTICLE CONTENT */}

        <div>
          <label
            htmlFor="content"
            className="mb-2 block font-semibold"
          >
            Article content
          </label>

          <textarea
            id="content"
            name="content"
            value={form.content}
            onChange={handleChange}
            rows="10"
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
            placeholder="Write the full article"
          />
        </div>

        {/* IMAGE URL */}

        <div>
          <label
            htmlFor="image"
            className="mb-2 block font-semibold"
          >
            Image URL
          </label>

          <input
            id="image"
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
            placeholder="https://example.com/image.jpg"
          />
        </div>

        {/* TAGS */}

        <div>
          <label
            htmlFor="tagsText"
            className="mb-2 block font-semibold"
          >
            Tags
          </label>

          <input
            id="tagsText"
            type="text"
            name="tagsText"
            value={form.tagsText}
            onChange={handleChange}
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
            placeholder="technology, india, business"
          />

          <p className="mt-1 text-xs text-slate-500">
            Separate tags with commas.
          </p>
        </div>

        {/* LANGUAGE */}

        <div>
          <label
            htmlFor="language"
            className="mb-2 block font-semibold"
          >
            Language
          </label>

          <select
            id="language"
            name="language"
            value={form.language}
            onChange={handleChange}
            className="w-full rounded-lg border p-3 outline-none focus:border-red-500"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
            <option value="ta">Tamil</option>
          </select>
        </div>

        {/* ACTION BUTTONS */}

        <div className="flex flex-wrap gap-3 pt-3">

          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={saving}
            className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Draft"}
          </button>

          <button
            type="button"
            onClick={() => handleSave(true)}
            disabled={saving}
            className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving
              ? "Submitting..."
              : "Submit for Review"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default AddNews;
