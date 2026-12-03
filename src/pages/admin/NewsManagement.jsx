
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useAdmin from "../../hooks/useAdmin";

import {
  getAllNews,
  deleteNews,
  assignArticleToReviewer,
  assignArticleToLanguageEditor,
} from "../../services/newsService";

import { getAllAdminAccounts } from "../../services/adminAuth";

function NewsManagement() {
  const { admin } = useAdmin();

  const [articles, setArticles] = useState([]);
  const [admins, setAdmins] = useState([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  // Popup notification state
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Delete confirmation popup state
  const [deletePopup, setDeletePopup] = useState({
    show: false,
    articleId: null,
    articleTitle: "",
  });

  const senior = ["super_admin", "chief_editor"].includes(admin?.role);

  // Show popup notification
  const showPopup = (message, type = "success") => {
    setPopup({
      show: true,
      message,
      type,
    });
  };

  // Close popup notification
  const closePopup = () => {
    setPopup({
      show: false,
      message: "",
      type: "success",
    });
  };

  // Automatically close notification after 3 seconds
  useEffect(() => {
    if (!popup.show) return;

    const timer = setTimeout(() => {
      closePopup();
    }, 3000);

    return () => clearTimeout(timer);
  }, [popup]);

  // Fetch articles and admins
  const refresh = useCallback(() => {
    const all = getAllNews();

    setArticles(
      admin?.role === "reporter"
        ? all.filter(
            (article) =>
              String(article.authorId) === String(admin?.id)
          )
        : all
    );

    setAdmins(
      getAllAdminAccounts().filter(
        (item) => item.active !== false
      )
    );
  }, [admin]);

  useEffect(() => {
    refresh();

    const listener = () => refresh();

    window.addEventListener("digitaly-storage", listener);

    return () => {
      window.removeEventListener("digitaly-storage", listener);
    };
  }, [refresh]);

  // Search and status filtering
  const filtered = useMemo(
    () =>
      articles.filter((article) => {
        const query = search.toLowerCase();

        const matchesText =
          !query ||
          article.title?.toLowerCase().includes(query) ||
          article.author?.toLowerCase().includes(query);

        const matchesStatus =
          status === "all" || article.status === status;

        return matchesText && matchesStatus;
      }),
    [articles, search, status]
  );

  // Handle assignments
  const run = (action, successMessage = "Article assignment updated.") => {
    try {
      action();
      refresh();

      showPopup(successMessage, "success");
    } catch (err) {
      showPopup(
        err.message || "Unable to complete action.",
        "error"
      );
    }
  };

  // Open delete confirmation popup
  const handleDelete = (article) => {
    setDeletePopup({
      show: true,
      articleId: article.id,
      articleTitle: article.title || "Untitled article",
    });
  };

  // Close delete confirmation popup
  const closeDeletePopup = () => {
    setDeletePopup({
      show: false,
      articleId: null,
      articleTitle: "",
    });
  };

  // Confirm and delete article
  const confirmDelete = () => {
    try {
      if (!deletePopup.articleId) {
        showPopup("Unable to identify the article.", "error");
        closeDeletePopup();
        return;
      }

      deleteNews(deletePopup.articleId, admin);

      closeDeletePopup();

      refresh();

      showPopup("Article deleted successfully.", "success");
    } catch (err) {
      closeDeletePopup();

      showPopup(
        err.message || "Unable to delete article.",
        "error"
      );
    }
  };

  return (
    <div className="space-y-6">

      {/* SUCCESS / ERROR POPUP NOTIFICATION */}
      {popup.show && (
        <div className="fixed top-5 right-5 z-[120] w-[calc(100%-2rem)] max-w-sm animate-in slide-in-from-right duration-300">
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 shadow-xl ${
              popup.type === "error"
                ? "border-red-200 bg-red-50 text-red-800"
                : "border-green-200 bg-green-50 text-green-800"
            }`}
          >
            <div className="flex-1">
              <p className="text-sm font-bold">
                {popup.type === "error" ? "Error" : "Success"}
              </p>

              <p className="mt-1 text-sm">
                {popup.message}
              </p>
            </div>

            <button
              type="button"
              onClick={closePopup}
              className="text-xl leading-none opacity-70 hover:opacity-100"
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION POPUP */}
      {deletePopup.show && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4"
          onClick={closeDeletePopup}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
          >
            {/* Warning icon */}
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-7 w-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.3 3.86 1.82 18.5a2 2 0 0 0 1.73 3h16.9a2 2 0 0 0 1.73-3L13.7 3.86a2 2 0 0 0-3.4 0Z"
                />
              </svg>
            </div>

            <h2
              id="delete-dialog-title"
              className="text-center text-xl font-bold text-slate-900"
            >
              Delete Article?
            </h2>

            <p className="mt-3 text-center text-sm text-slate-600">
              Are you sure you want to delete this article?
              This action cannot be undone.
            </p>

            <p className="mt-3 text-center font-semibold text-slate-800">
              {deletePopup.articleTitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={closeDeletePopup}
                className="flex-1 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {admin?.role === "reporter"
              ? "My Articles"
              : "News Management"}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View articles and manage the actions allowed for your role.
          </p>
        </div>

        {["reporter", "super_admin"].includes(admin?.role) && (
          <Link
            to="/admin/add-article"
            className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            + Add Article
          </Link>
        )}
      </div>

      {/* SEARCH AND FILTER */}
      <div className="flex flex-col gap-3 rounded-xl border bg-white p-4 md:flex-row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title or author"
          className="flex-1 rounded-lg border p-3 outline-none focus:ring-2 focus:ring-red-500"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border p-3 outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="all">All statuses</option>

          {[
            "draft",
            "submitted",
            "pending_review",
            "under_review",
            "changes_requested",
            "approved",
            "published",
            "rejected",
          ].map((value) => (
            <option key={value} value={value}>
              {value.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </div>

      {/* NEWS TABLE */}
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="p-4">Article</th>
              <th className="p-4">Author</th>
              <th className="p-4">Status</th>

              {senior && (
                <>
                  <th className="p-4">Reviewer assignment</th>
                  <th className="p-4">Translation assignment</th>
                </>
              )}

              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((article) => {
              const isOwn =
                String(article.authorId) === String(admin?.id);

              const canEdit =
                senior ||
                (admin?.role === "reporter" &&
                  isOwn &&
                  ["draft", "changes_requested"].includes(
                    article.status
                  ));

              return (
                <tr
                  key={article.id}
                  className="border-t align-top"
                >
                  {/* ARTICLE */}
                  <td className="min-w-56 p-4">
                    <p className="font-semibold">
                      {article.title}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {article.category}
                    </p>
                  </td>

                  {/* AUTHOR */}
                  <td className="p-4">
                    {article.author}
                  </td>

                  {/* STATUS */}
                  <td className="p-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
                      {article.status?.replaceAll("_", " ")}
                    </span>
                  </td>

                  {/* ASSIGNMENTS */}
                  {senior && (
                    <>
                      <td className="min-w-52 p-4">
                        {[
                          "submitted",
                          "pending_review",
                          "under_review",
                          "changes_requested",
                        ].includes(article.status) ? (
                          <select
                            value={article.assignedReviewerId || ""}
                            onChange={(e) =>
                              run(
                                () =>
                                  assignArticleToReviewer(
                                    article.id,
                                    e.target.value,
                                    admin
                                  )
                              )
                            }
                            className="w-full rounded-lg border p-2"
                          >
                            <option value="">
                              Assign reviewer...
                            </option>

                            {admins
                              .filter(
                                (item) => item.role === "reviewer"
                              )
                              .map((item) => (
                                <option
                                  key={item.id}
                                  value={item.id}
                                >
                                  {item.name}
                                </option>
                              ))}
                          </select>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Available after submission
                          </span>
                        )}
                      </td>

                      <td className="min-w-52 p-4">
                        {["approved", "published"].includes(
                          article.status
                        ) ? (
                          <select
                            value={article.languageEditorId || ""}
                            onChange={(e) =>
                              run(
                                () =>
                                  assignArticleToLanguageEditor(
                                    article.id,
                                    e.target.value,
                                    admin
                                  )
                              )
                            }
                            className="w-full rounded-lg border p-2"
                          >
                            <option value="">
                              Assign language editor...
                            </option>

                            {admins
                              .filter(
                                (item) =>
                                  item.role === "language_editor"
                              )
                              .map((item) => (
                                <option
                                  key={item.id}
                                  value={item.id}
                                >
                                  {item.name}
                                </option>
                              ))}
                          </select>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Available after approval
                          </span>
                        )}
                      </td>
                    </>
                  )}

                  {/* ACTIONS */}
                  <td className="p-4">
                    <div className="flex flex-wrap gap-3">
                      {(senior ||
                        (admin?.role === "reviewer" &&
                          String(article.assignedReviewerId) ===
                            String(admin.id))) && (
                        <Link
                          to={`/admin/review/${article.id}`}
                          className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                          Review
                        </Link>
                      )}

                      {canEdit && (
                        <Link
                          to={`/admin/articles/${article.id}/edit`}
                          className="font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                          Edit
                        </Link>
                      )}

                      {(senior ||
                        (admin?.role === "reporter" &&
                          isOwn &&
                          article.status === "draft")) && (
                        <button
                          type="button"
                          onClick={() => handleDelete(article)}
                          className="font-semibold text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={senior ? 6 : 4}
                  className="p-8 text-center text-slate-500"
                >
                  No articles found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default NewsManagement;
