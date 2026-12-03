import { storageService, createId } from "./storageService";
import { getAllAdminAccounts } from "./adminAuth";

export const NEWS_STATUS = {
  DRAFT: "draft",
  SUBMITTED: "submitted",
  PENDING_REVIEW: "pending_review",
  UNDER_REVIEW: "under_review",
  CHANGES_REQUESTED: "changes_requested",
  APPROVED: "approved",
  PUBLISHED: "published",
  REJECTED: "rejected",
};

const normalizeStatus = (status) =>
  String(status || "").trim().toLowerCase().replace(/\s+/g, "_");

const getUserId = (user) =>
  user?.id || user?._id || user?.userId || null;

const allNews = () => {
  const value = storageService.getNews();
  return Array.isArray(value) ? value : [];
};

export const getAllNews = () => allNews();

export const getNewsById = (id) =>
  allNews().find((article) => String(article.id) === String(id)) || null;

export const getNewsByCategory = (category) =>
  allNews().filter((article) =>
    normalizeStatus(article.status) === NEWS_STATUS.PUBLISHED &&
    String(article.category || "").toLowerCase() === String(category || "").toLowerCase()
  );

export const getPublishedNews = () =>
  allNews().filter((article) =>
    normalizeStatus(article.status) === NEWS_STATUS.PUBLISHED
  );

export const getPendingNews = () =>
  allNews().filter((article) =>
    [
      NEWS_STATUS.SUBMITTED,
      NEWS_STATUS.PENDING_REVIEW,
      NEWS_STATUS.UNDER_REVIEW,
      NEWS_STATUS.CHANGES_REQUESTED,
    ].includes(normalizeStatus(article.status))
  );

export const getArticlesForReview = () => getPendingNews();

const saveOne = (id, transform) => {
  const articles = allNews();
  const index = articles.findIndex((item) => String(item.id) === String(id));
  if (index < 0) throw new Error("Article not found.");
  const updated = transform(articles[index]);
  const next = [...articles];
  next[index] = updated;
  storageService.saveNews(next);
  return updated;
};

export const addNews = (formData, admin) => {
  if (!admin) throw new Error("Please log in first.");
  if (!["super_admin", "chief_editor", "reporter"].includes(admin.role)) {
    throw new Error("Your role cannot create news articles.");
  }
  if (!formData?.title?.trim() || !formData?.content?.trim()) {
    throw new Error("Title and article content are required.");
  }

  const now = new Date().toISOString();
  const article = {
    id: createId(),
    title: formData.title.trim(),
    slug: formData.title.trim().toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    category: formData.category || "World",
    author: admin.name || admin.email || "Unknown author",
    authorId: String(getUserId(admin) || ""),
    description: formData.description || "",
    content: formData.content,
    image: formData.image || "",
    tags: Array.isArray(formData.tags) ? formData.tags : [],
    region: formData.region || "india",
    language: formData.language || "en",
    country: formData.country || "",
    sourceName: formData.sourceName || "",
    sourceUrl: formData.sourceUrl || "",
    newsType: formData.newsType || "standard",
    status: NEWS_STATUS.DRAFT,
    assignedReviewerId: null,
    assignedReviewerName: null,
    languageEditorId: null,
    translatedContent: "",
    translationStatus: "not_assigned",
    translationFeedback: "",
    translationSubmittedBy: null,
    translationSubmittedAt: null,
    reviews: [],
    reviewComment: "",
    createdAt: now,
    updatedAt: now,
    submittedAt: null,
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: null,
  };

  storageService.saveNews([...allNews(), article]);
  return article;
};

export const updateNews = (id, updates, admin) => {
  if (!admin) throw new Error("Please log in first.");
  return saveOne(id, (article) => {
    const isSenior = ["super_admin", "chief_editor"].includes(admin.role);
    const isAuthor = String(article.authorId) === String(getUserId(admin));
    if (!isSenior && !isAuthor) {
      throw new Error("You can only edit your own articles.");
    }
    const status = normalizeStatus(article.status);
    if (!isSenior && ![NEWS_STATUS.DRAFT, NEWS_STATUS.CHANGES_REQUESTED].includes(status)) {
      throw new Error("You can only edit your own draft or articles returned for corrections.");
    }
    if (admin.role === "reporter" && updates.status &&
        normalizeStatus(updates.status) !== status) {
      throw new Error("Reporters cannot change an article's editorial status directly.");
    }
    return {
      ...article,
      ...updates,
      id: article.id,
      authorId: article.authorId,
      // Editorial status can only be changed through updateStatus().
      status: article.status,
      updatedAt: new Date().toISOString(),
    };
  });
};

export const submitArticle = (id, admin) => {
  if (!admin) throw new Error("Please log in first.");
  return saveOne(id, (article) => {
    if (String(article.authorId) !== String(getUserId(admin))) {
      throw new Error("Only the article author can submit it.");
    }
    if (!["draft", "changes_requested"].includes(normalizeStatus(article.status))) {
      throw new Error("This article cannot be submitted in its current status.");
    }
    return {
      ...article,
      status: NEWS_STATUS.SUBMITTED,
      submittedAt: new Date().toISOString(),
      reviewComment: "",
      updatedAt: new Date().toISOString(),
    };
  });
};

const requireSeniorEditor = (admin, action) => {
  if (!["super_admin", "chief_editor"].includes(admin?.role)) {
    throw new Error(`Only a Super Admin or Chief Editor can ${action}.`);
  }
};

export const assignArticleToReviewer = (articleId, reviewerId, admin) => {
  requireSeniorEditor(admin, "assign reviewers");
  if (!reviewerId) throw new Error("Select a Reviewer.");
  const reviewer = getAllAdminAccounts().find(
    (item) => String(item.id) === String(reviewerId) &&
      item.role === "reviewer" && item.active !== false
  );
  if (!reviewer) throw new Error("The selected Reviewer account was not found or is inactive.");

  return saveOne(articleId, (article) => {
    if (!["submitted", "pending_review", "under_review", "changes_requested"].includes(normalizeStatus(article.status))) {
      throw new Error("Submit the article before assigning it to a Reviewer.");
    }
    return {
      ...article,
      assignedReviewerId: String(reviewer.id),
      assignedReviewerName: reviewer.name,
      status: NEWS_STATUS.PENDING_REVIEW,
      updatedAt: new Date().toISOString(),
    };
  });
};

export const getPendingNewsForReviewer = (reviewerId) => {
  if (!reviewerId) return [];
  return getPendingNews().filter((article) => {
    if (String(article.assignedReviewerId) !== String(reviewerId)) return false;
    const reviews = Array.isArray(article.reviews) ? article.reviews : [];
    const latestReview = reviews
      .filter((item) => String(item.reviewerId) === String(reviewerId))
      .sort((a, b) => new Date(b.reviewedAt || 0) - new Date(a.reviewedAt || 0))[0];
    if (!latestReview) return true;
    const submittedAt = new Date(article.submittedAt || article.updatedAt || 0).getTime();
    const reviewedAt = new Date(latestReview.reviewedAt || 0).getTime();
    return submittedAt > reviewedAt;
  });
};

export const startReview = (id, admin) => {
  if (!["reviewer", "chief_editor", "super_admin"].includes(admin?.role)) {
    throw new Error("You do not have permission to review articles.");
  }
  return saveOne(id, (article) => {
    if (admin.role === "reviewer" &&
        String(article.assignedReviewerId) !== String(getUserId(admin))) {
      throw new Error("This article is not assigned to you.");
    }
    if (!["submitted", "pending_review", "under_review", "changes_requested"].includes(normalizeStatus(article.status))) {
      throw new Error("This article is not waiting for review.");
    }
    return {
      ...article,
      status: NEWS_STATUS.UNDER_REVIEW,
      updatedAt: new Date().toISOString(),
    };
  });
};

export const saveArticleReview = (id, admin, feedback, recommendation) => {
  if (!["reviewer", "chief_editor", "super_admin"].includes(admin?.role)) {
    throw new Error("You do not have permission to review articles.");
  }
  if (!String(feedback || "").trim()) throw new Error("Please enter review feedback.");
  if (!["Approve", "Reject", "Request Changes"].includes(recommendation)) {
    throw new Error("Select a valid recommendation.");

  }
  return saveOne(id, (article) => {
    if (admin.role === "reviewer" &&
        String(article.assignedReviewerId) !== String(getUserId(admin))) {
      throw new Error("This article is not assigned to you.");
    }
    if (admin.role === "reviewer" && normalizeStatus(article.status) !== NEWS_STATUS.UNDER_REVIEW) {
      throw new Error("Start the review before submitting your recommendation.");
    }
    const reviewerId = String(getUserId(admin) || "");
    const reviews = Array.isArray(article.reviews) ? article.reviews : [];
    const nextReview = {
      reviewerId,
      reviewerName: admin.name || admin.email || "Reviewer",
      feedback: feedback.trim(),
      recommendation,
      reviewedAt: new Date().toISOString(),
    };
    return {
      ...article,
      reviews: [...reviews, nextReview],
      reviewComment: feedback.trim(),
      updatedAt: new Date().toISOString(),
    };
  });
};

export const updateStatus = (id, status, admin, comment = "") => {
  const nextStatus = normalizeStatus(status);
  if (!admin) throw new Error("Please log in first.");

  if (admin.role === "reviewer") {
    throw new Error("Reviewers submit recommendations; only the Chief Editor or Super Admin makes the final decision.");
  }
  if (!["super_admin", "chief_editor"].includes(admin.role)) {
    throw new Error("Your role cannot change article status.");
  }
  if (![
    NEWS_STATUS.UNDER_REVIEW,
    NEWS_STATUS.CHANGES_REQUESTED,
    NEWS_STATUS.APPROVED,
    NEWS_STATUS.REJECTED,
    NEWS_STATUS.PUBLISHED,
  ].includes(nextStatus)) {
    throw new Error("Invalid article status.");
  }

  return saveOne(id, (article) => {
    const currentStatus = normalizeStatus(article.status);
    if (nextStatus === NEWS_STATUS.PUBLISHED && currentStatus !== NEWS_STATUS.APPROVED) {
      throw new Error("Only an approved article can be published.");
    }
    if ([NEWS_STATUS.APPROVED, NEWS_STATUS.REJECTED, NEWS_STATUS.CHANGES_REQUESTED].includes(nextStatus) &&
        ![NEWS_STATUS.SUBMITTED, NEWS_STATUS.PENDING_REVIEW, NEWS_STATUS.UNDER_REVIEW, NEWS_STATUS.CHANGES_REQUESTED].includes(currentStatus)) {
      throw new Error("This article is not in a state that can receive an editorial decision.");
    }
    const now = new Date().toISOString();
    return {
      ...article,
      status: nextStatus,
      reviewComment: comment,
      reviewedBy: admin.name || admin.email || "Editor",
      reviewedAt: now,
      publishedAt: nextStatus === NEWS_STATUS.PUBLISHED ? now : article.publishedAt,
      updatedAt: now,
    };
  });
};

export const getNewsReviewedByReviewer = (reviewerId) => {
  if (!reviewerId) return [];
  return allNews().map((article) => {
    const review = (Array.isArray(article.reviews) ? article.reviews : [])
      .filter((item) => String(item.reviewerId) === String(reviewerId))
      .sort((a, b) => new Date(b.reviewedAt || 0) - new Date(a.reviewedAt || 0))[0];
    return review ? { ...article, myReview: review } : null;
  }).filter(Boolean);
};

export const assignArticleToLanguageEditor = (articleId, editorId, admin) => {
  requireSeniorEditor(admin, "assign Language Editors");
  if (!editorId) throw new Error("Select a Language Editor.");
  const editor = getAllAdminAccounts().find(
    (item) => String(item.id) === String(editorId) &&
      item.role === "language_editor" && item.active !== false
  );
  if (!editor) throw new Error("The selected Language Editor was not found or is inactive.");

  return saveOne(articleId, (article) => {
    if (![NEWS_STATUS.APPROVED, NEWS_STATUS.PUBLISHED].includes(normalizeStatus(article.status))) {
      throw new Error("Approve the original article before assigning it for translation.");
    }
    return {
    ...article,
    languageEditorId: String(editor.id),
    languageEditorName: editor.name,
    translationStatus: "assigned",
    translatedContent: "",
    translationFeedback: "",
    translationSubmittedBy: null,
    translationSubmittedAt: null,
    updatedAt: new Date().toISOString(),
  };
  });
};

export const getArticlesAssignedToLanguageEditor = (editorId) => {
  if (!editorId) return [];
  return allNews().filter((article) =>
    String(article.languageEditorId || "") === String(editorId) &&
    ["assigned", "changes_requested"].includes(normalizeStatus(article.translationStatus))
  );
};

export const submitTranslation = (articleId, translatedContent, editor) => {
  if (editor?.role !== "language_editor") {
    throw new Error("Only a Language Editor can submit translations.");
  }
  if (!String(translatedContent || "").trim()) {
    throw new Error("Please enter the translated content.");
  }

  return saveOne(articleId, (article) => {
    if (String(article.languageEditorId || "") !== String(getUserId(editor))) {
      throw new Error("This article is not assigned to your account.");
    }
    if (!["assigned", "changes_requested"].includes(normalizeStatus(article.translationStatus))) {
      throw new Error("This translation is not open for submission.");
    }
    return {
      ...article,
      translatedContent: translatedContent.trim(),
      translationStatus: "submitted",
      translationSubmittedBy: String(getUserId(editor)),
      translationSubmittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  });
};

export const getTranslationsForApproval = () =>
  allNews().filter((article) =>
    normalizeStatus(article.translationStatus) === "submitted"
  );

export const reviewTranslation = (articleId, decision, feedback, admin) => {
  requireSeniorEditor(admin, "review translations");
  if (!["approved", "changes_requested"].includes(decision)) {
    throw new Error("Choose approve or request changes.");
  }
  return saveOne(articleId, (article) => {
    if (normalizeStatus(article.translationStatus) !== "submitted") {
      throw new Error("This translation is not awaiting approval.");
    }
    return {
      ...article,
      translationStatus: decision,
      translationFeedback: String(feedback || "").trim(),
      translationReviewedBy: admin.name || admin.email,
      translationReviewedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  });
};

export const deleteNews = (id, admin) => {
  if (!admin) throw new Error("Please log in first.");
  const article = getNewsById(id);
  if (!article) throw new Error("Article not found.");

  const isSenior = ["super_admin", "chief_editor"].includes(admin.role);
  const isOwnDraft = admin.role === "reporter" &&
    String(article.authorId) === String(getUserId(admin)) &&
    normalizeStatus(article.status) === NEWS_STATUS.DRAFT;

  if (!isSenior && !isOwnDraft) {
    throw new Error("You do not have permission to delete this article.");
  }

  storageService.saveNews(allNews().filter((item) => String(item.id) !== String(id)));
};

export const searchNews = (query) => {
  const value = String(query || "").trim().toLowerCase();
  return getPublishedNews().filter((article) =>
    [article.title, article.description, article.category, article.author,
      ...(Array.isArray(article.tags) ? article.tags : [])]
      .join(" ").toLowerCase().includes(value)
  );
};
