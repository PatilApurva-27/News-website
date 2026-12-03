import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getNewsById,
  startReview,
  saveArticleReview,
  updateStatus,
} from "../../../services/newsService";
import { getAdminDetails } from "../../../services/adminAuth";

function ReviewArticle() {
  const { id } = useParams();
  const admin = getAdminDetails();
  const [article, setArticle] = useState(null);
  const [comment, setComment] = useState("");
  const [recommendation, setRecommendation] = useState("Approve");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const refresh = () => {
    const current = getNewsById(id);
    setArticle(current);
    if (current?.reviewComment) setComment(current.reviewComment);
  };

  useEffect(() => {
    refresh();
    const listener = () => refresh();
    window.addEventListener("digitaly-storage", listener);
    return () => window.removeEventListener("digitaly-storage", listener);
  }, [id]);

  const run = (action) => {
    setError("");
    setMessage("");
    try {
      if (action === "start") {
        startReview(id, admin);
        setMessage("Review started.");
      } else if (action === "recommend") {
        saveArticleReview(id, admin, comment, recommendation);
        setMessage("Your review recommendation has been submitted to the Chief Editor.");
      } else {
        updateStatus(id, action, admin, comment);
        setMessage(`Article status updated to ${action.replaceAll("_", " ")}.`);
      }
      refresh();
    } catch (err) {
      setError(err.message || "Unable to complete this action.");
    }
  };

  if (!article) return <div className="rounded-xl bg-white p-8 text-center">Article not found.</div>;

  const isReviewer = admin?.role === "reviewer";
  const isEditor = ["super_admin", "chief_editor"].includes(admin?.role);
  const isAssigned = String(article.assignedReviewerId || "") === String(admin?.id || "");
  const reviews = Array.isArray(article.reviews) ? article.reviews : [];

  if (isReviewer && !isAssigned) {
    return <div className="rounded-xl bg-red-50 p-6 text-red-700">This article is not assigned to your reviewer account.</div>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link to={isReviewer ? "/admin/reviewer" : "/admin/articles"} className="font-semibold text-red-600">← Back</Link>
      <article className="rounded-xl border bg-white p-5 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{article.title}</h1>
            <p className="mt-2 text-sm text-slate-500">By {article.author} · {article.category}</p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm">{article.status?.replaceAll("_", " ")}</span>
        </div>
        {article.image && <img src={article.image} alt={article.title} className="my-6 max-h-96 w-full rounded-xl object-cover" />}
        <p className="font-semibold">{article.description}</p>
        <div className="mt-4 whitespace-pre-wrap leading-8 text-slate-700">{article.content}</div>
      </article>

      <section className="rounded-xl border bg-white p-5 md:p-8">
        <h2 className="text-lg font-bold">Review feedback</h2>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={5} className="mt-3 w-full rounded-lg border p-3" placeholder="Write factual checks, sources, corrections or editorial feedback..." />
        {isReviewer && (
          <div className="mt-4">
            <label className="mb-2 block text-sm font-semibold">Recommendation</label>
            <select value={recommendation} onChange={(e) => setRecommendation(e.target.value)} className="rounded-lg border p-3">
              <option value="Approve">Recommend approval</option>
              <option value="Request Changes">Request changes</option>
              <option value="Reject">Recommend rejection</option>
            </select>
          </div>
        )}

        {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}

        <div className="mt-5 flex flex-wrap gap-3">
          {isReviewer && ["submitted", "pending_review"].includes(article.status) && (
            <button onClick={() => run("start")} className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white">Start review</button>
          )}
          {isReviewer && (
            <button onClick={() => run("recommend")} className="rounded-lg bg-amber-600 px-4 py-3 font-semibold text-white">Submit recommendation</button>
          )}
          {isEditor && (
            <>
              <button onClick={() => run("changes_requested")} className="rounded-lg bg-amber-600 px-4 py-3 font-semibold text-white">Request reporter corrections</button>
              <button onClick={() => run("rejected")} className="rounded-lg bg-red-600 px-4 py-3 font-semibold text-white">Reject article</button>
              <button onClick={() => run("approved")} className="rounded-lg bg-green-600 px-4 py-3 font-semibold text-white">Approve article</button>
              <button onClick={() => run("published")} className="rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white">Publish article</button>
            </>
          )}
        </div>
      </section>

      <section className="rounded-xl border bg-white p-5">
        <h2 className="font-bold">Review history ({reviews.length})</h2>
        {reviews.length === 0 ? <p className="mt-3 text-sm text-slate-500">No review feedback submitted yet.</p> :
          <div className="mt-3 space-y-3">
            {reviews.map((review, index) => (
              <div key={`${review.reviewerId}-${index}`} className="rounded-lg bg-slate-50 p-4">
                <p className="font-semibold">{review.reviewerName} · {review.recommendation}</p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{review.feedback}</p>
                <p className="mt-2 text-xs text-slate-500">{review.reviewedAt ? new Date(review.reviewedAt).toLocaleString() : ""}</p>
              </div>
            ))}
          </div>
        }
      </section>
    </div>
  );
}

export default ReviewArticle;
