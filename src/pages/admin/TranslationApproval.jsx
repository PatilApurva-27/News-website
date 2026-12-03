import { useCallback, useEffect, useState } from "react";
import { getTranslationsForApproval, reviewTranslation } from "../../services/newsService";
import { getAdminDetails } from "../../services/adminAuth";

function TranslationApproval() {
  const admin = getAdminDetails();
  const [items, setItems] = useState([]);
  const [feedback, setFeedback] = useState({});
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const refresh = useCallback(() => setItems(getTranslationsForApproval()), []);

  useEffect(() => {
    refresh();
    const listener = () => refresh();
    window.addEventListener("digitaly-storage", listener);
    return () => window.removeEventListener("digitaly-storage", listener);
  }, [refresh]);

  const decide = (articleId, decision) => {
    try {
      setError("");
      reviewTranslation(articleId, decision, feedback[articleId] || "", admin);
      setMessage(decision === "approved" ? "Translation approved." : "Corrections requested.");
      refresh();
    } catch (err) {
      setError(err.message || "Unable to update translation.");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Translation Approval</h1>
        <p className="mt-1 text-sm text-slate-500">Review translations submitted by Language Editors.</p>
      </div>
      {error && <p className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      {message && <p className="rounded-lg bg-green-50 p-3 text-green-700">{message}</p>}
      {items.length === 0 ? <div className="rounded-xl bg-white p-8 text-center text-slate-500">No translations are waiting for approval.</div> :
        items.map((article) => (
          <section key={article.id} className="rounded-xl border bg-white p-5">
            <h2 className="text-lg font-bold">{article.title}</h2>
            <p className="mt-1 text-xs text-slate-500">Submitted by {article.languageEditorName || article.translationSubmittedBy || "Language Editor"}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div><h3 className="mb-2 text-sm font-semibold">Original</h3><div className="max-h-64 overflow-y-auto whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm">{article.content}</div></div>
              <div><h3 className="mb-2 text-sm font-semibold">Translation</h3><div className="max-h-64 overflow-y-auto whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm">{article.translatedContent}</div></div>
            </div>
            <textarea value={feedback[article.id] || ""} onChange={(e) => setFeedback((prev) => ({ ...prev, [article.id]: e.target.value }))} rows={2} placeholder="Feedback for the Language Editor (optional)" className="mt-4 w-full rounded-lg border p-3" />
            <div className="mt-3 flex flex-wrap gap-3">
              <button onClick={() => decide(article.id, "approved")} className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white">Approve translation</button>
              <button onClick={() => decide(article.id, "changes_requested")} className="rounded-lg bg-amber-600 px-4 py-2 font-semibold text-white">Request corrections</button>
            </div>
          </section>
        ))
      }
    </div>
  );
}

export default TranslationApproval;
