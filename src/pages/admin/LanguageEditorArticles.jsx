
import { useCallback, useEffect, useState } from "react";
import useAdmin from "../../hooks/useAdmin";
import {
  getArticlesAssignedToLanguageEditor,
  submitTranslation,
} from "../../services/newsService";
import { FiRefreshCw, FiSend, FiFileText } from "react-icons/fi";

function LanguageEditorArticles() {
  const { admin } = useAdmin();
  const editorId = admin?.id || admin?._id || admin?.userId;

  const [articles, setArticles] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [translatedContent, setTranslatedContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadArticles = useCallback(async () => {
    if (!editorId) {
      setError("Unable to identify your Language Editor account.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const result = await getArticlesAssignedToLanguageEditor(editorId);
      setArticles(result);
    } catch (loadError) {
      setError("Unable to load assigned articles.");
    } finally {
      setLoading(false);
    }
  }, [editorId]);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  const selectedArticle = articles.find(
    (article) => String(article.id) === String(selectedId)
  );

  const handleSelect = (article) => {
    setSelectedId(String(article.id));
    setTranslatedContent(article.translatedContent || article.content || "");
    setMessage("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedArticle) {
      setError("Select an assigned article first.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await submitTranslation(
        selectedArticle.id,
        translatedContent,
        admin
      );

      setMessage("Translation submitted successfully.");
      setSelectedId("");
      setTranslatedContent("");
      await loadArticles();
    } catch (submitError) {
      setError(submitError.message || "Unable to submit translation.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            My Assigned Articles
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review and submit translations assigned to your account.
          </p>
        </div>

        <button
          type="button"
          onClick={loadArticles}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {loading ? (
        <p className="py-10 text-center text-slate-500">
          Loading assigned articles...
        </p>
      ) : articles.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <FiFileText className="mx-auto mb-3 text-slate-400" size={32} />
          <p className="font-semibold text-slate-800">
            No assigned articles
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Articles assigned to your account will appear here.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="space-y-3">
            {articles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => handleSelect(article)}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  String(selectedId) === String(article.id)
                    ? "border-red-500 bg-red-50"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <p className="font-semibold text-slate-900">
                  {article.title}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {article.category || "Uncategorized"} · {article.status}
                </p>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            {!selectedArticle ? (
              <p className="py-10 text-center text-sm text-slate-500">
                Select an article to edit its translation.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {selectedArticle.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Assigned to: {admin?.name || admin?.email}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Original article content
                  </label>
                  <div className="max-h-48 overflow-y-auto whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                    {selectedArticle.content || "No content available."}
                  </div>
                </div>

                {selectedArticle.translationFeedback && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                    <strong>Editor feedback:</strong> {selectedArticle.translationFeedback}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="translated-content"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Translated content
                  </label>
                  <textarea
                    id="translated-content"
                    rows={12}
                    value={translatedContent}
                    onChange={(event) =>
                      setTranslatedContent(event.target.value)
                    }
                    className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-red-500"
                    placeholder="Enter the translated article..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  <FiSend />
                  {saving ? "Submitting..." : "Submit Translation"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default LanguageEditorArticles;
