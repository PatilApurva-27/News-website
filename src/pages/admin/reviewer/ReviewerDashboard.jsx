import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useAdmin from "../../../hooks/useAdmin";
import {
  getPendingNewsForReviewer,
  getPendingNews,
  getNewsReviewedByReviewer,
} from "../../../services/newsService";

function ReviewerDashboard() {
  const { admin } = useAdmin();
  const reviewerId = admin?.id || admin?._id || admin?.userId;
  const [pending, setPending] = useState([]);
  const [reviewed, setReviewed] = useState([]);
  const [tab, setTab] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(() => {
    try {
      setLoading(true);
      setError("");
      setPending(
        ["super_admin", "chief_editor"].includes(admin?.role)
          ? getPendingNews()
          : getPendingNewsForReviewer(reviewerId)
      );
      setReviewed(getNewsReviewedByReviewer(reviewerId));
    } catch (err) {
      setError(err.message || "Unable to load review assignments.");
    } finally {
      setLoading(false);
    }
  }, [reviewerId, admin?.role]);

  useEffect(() => {
    refresh();
    const listener = () => refresh();
    window.addEventListener("digitaly-storage", listener);
    return () => window.removeEventListener("digitaly-storage", listener);
  }, [refresh]);

  const list = useMemo(() => tab === "pending" ? pending : reviewed, [tab, pending, reviewed]);

  if (admin?.role !== "reviewer" && !["chief_editor", "super_admin"].includes(admin?.role)) {
    return <p className="rounded-lg bg-red-50 p-4 text-red-700">You cannot access the reviewer workspace.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reviewer Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            {admin?.role === "reviewer"
              ? "Only articles assigned to your account appear in this queue."
              : "View article assignments and review activity."}
          </p>
        </div>
        <button onClick={refresh} disabled={loading} className="rounded-lg border px-4 py-2 text-sm font-semibold">
          Refresh
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Assigned pending</p><p className="mt-2 text-2xl font-bold">{pending.length}</p></div>
        <div className="rounded-xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">My reviews</p><p className="mt-2 text-2xl font-bold">{reviewed.length}</p></div>
        <div className="rounded-xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Assigned reviewer</p><p className="mt-2 font-bold">{admin?.name || "Reviewer"}</p></div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab("pending")} className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab === "pending" ? "bg-red-600 text-white" : "bg-white"}`}>Pending ({pending.length})</button>
        <button onClick={() => setTab("reviewed")} className={`rounded-lg px-4 py-2 text-sm font-semibold ${tab === "reviewed" ? "bg-red-600 text-white" : "bg-white"}`}>Review history ({reviewed.length})</button>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      {loading ? <p className="py-10 text-center text-slate-500">Loading...</p> :
        list.length === 0 ? <div className="rounded-xl bg-white p-10 text-center text-slate-500">No articles in this section.</div> :
        <div className="overflow-hidden rounded-xl border bg-white">
          {list.map((article) => (
            <div key={article.id} className="flex flex-col gap-3 border-b p-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-slate-900">{article.title}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {article.category || "Uncategorized"} · {article.author || "Unknown author"} · {article.status?.replaceAll("_", " ")}
                </p>
                {article.myReview && <p className="mt-2 text-sm text-slate-600">Recommendation: {article.myReview.recommendation}</p>}
              </div>
              <Link to={`/admin/review/${article.id}`} className="rounded-lg bg-red-600 px-4 py-2 text-center text-sm font-semibold text-white">
                {tab === "pending" ? "Review article" : "View review"}
              </Link>
            </div>
          ))}
        </div>
      }
    </div>
  );
}

export default ReviewerDashboard;
