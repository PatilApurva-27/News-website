export const ADMIN_ROLES = {
  SUPER_ADMIN: "super_admin",
  CHIEF_EDITOR: "chief_editor",
  LANGUAGE_EDITOR: "language_editor",
  REPORTER: "reporter",
  CATEGORY_MANAGER: "category_manager",
  REVIEWER: "reviewer",
};

export const ROLE_LABELS = {
  super_admin: "Super Admin",
  chief_editor: "Chief Editor",
  language_editor: "Language Editor",
  reporter: "Reporter",
  category_manager: "Category Manager",
  reviewer: "Reviewer",
};

export const PERMISSIONS = {
  DASHBOARD_VIEW: "dashboard.view",
  USERS_VIEW: "users.view",
  USERS_MANAGE: "users.manage",
  ARTICLES_VIEW_ALL: "articles.view.all",
  ARTICLES_VIEW_OWN: "articles.view.own",
  ARTICLES_VIEW_ASSIGNED: "articles.view.assigned",
  ARTICLES_CREATE: "articles.create",
  ARTICLES_CREATE_INTERNATIONAL: "articles.create.international",
  ARTICLES_EDIT_OWN: "articles.edit.own",
  ARTICLES_EDIT_ANY: "articles.edit.any",
  ARTICLES_DELETE_OWN_DRAFT: "articles.delete.own.draft",
  ARTICLES_DELETE_ANY: "articles.delete.any",
  ARTICLES_SUBMIT: "articles.submit",
  ARTICLES_REVIEW: "articles.review",
  ARTICLES_APPROVE: "articles.approve",
  ARTICLES_REJECT: "articles.reject",
  ARTICLES_PUBLISH: "articles.publish",
  REVIEWERS_ASSIGN: "reviewers.assign",
  TRANSLATIONS_VIEW: "translations.view",
  TRANSLATIONS_SUBMIT: "translations.submit",
  TRANSLATIONS_ASSIGN: "translations.assign",
  TRANSLATIONS_APPROVE: "translations.approve",
  CATEGORIES_VIEW: "categories.view",
  CATEGORIES_MANAGE: "categories.manage",
  SOCIAL_VIEW: "social.view",
  SOCIAL_MANAGE: "social.manage",
  SETTINGS_MANAGE: "settings.manage",
};

const rolePermissions = {
  super_admin: Object.values(PERMISSIONS),

  chief_editor: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ARTICLES_VIEW_ALL,
    PERMISSIONS.ARTICLES_EDIT_ANY,
    PERMISSIONS.ARTICLES_REVIEW,
    PERMISSIONS.ARTICLES_APPROVE,
    PERMISSIONS.ARTICLES_REJECT,
    PERMISSIONS.ARTICLES_PUBLISH,
    PERMISSIONS.REVIEWERS_ASSIGN,
    PERMISSIONS.TRANSLATIONS_VIEW,
    PERMISSIONS.TRANSLATIONS_ASSIGN,
    PERMISSIONS.TRANSLATIONS_APPROVE,
    PERMISSIONS.CATEGORIES_VIEW,
    PERMISSIONS.SOCIAL_VIEW,
  ],

  language_editor: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ARTICLES_VIEW_ASSIGNED,
    PERMISSIONS.TRANSLATIONS_VIEW,
    PERMISSIONS.TRANSLATIONS_SUBMIT,
  ],

  reporter: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ARTICLES_VIEW_OWN,
    PERMISSIONS.ARTICLES_CREATE,
    PERMISSIONS.ARTICLES_CREATE_INTERNATIONAL,
    PERMISSIONS.ARTICLES_EDIT_OWN,
    PERMISSIONS.ARTICLES_DELETE_OWN_DRAFT,
    PERMISSIONS.ARTICLES_SUBMIT,
  ],

  category_manager: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.CATEGORIES_VIEW,
    PERMISSIONS.CATEGORIES_MANAGE,
  ],

  reviewer: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ARTICLES_VIEW_ASSIGNED,
    PERMISSIONS.ARTICLES_REVIEW,
  ],
};

export const normalizeRole = (role) =>
  String(role || "").trim().toLowerCase().replaceAll(" ", "_");

export const getRoleLabel = (role) =>
  ROLE_LABELS[normalizeRole(role)] || "Unknown role";

export const getRolePermissions = (role) =>
  rolePermissions[normalizeRole(role)] || [];

export const hasPermission = (role, permission) => {
  const normalized = normalizeRole(role);
  return normalized === ADMIN_ROLES.SUPER_ADMIN ||
    Boolean(rolePermissions[normalized]?.includes(permission));
};

export const hasAnyPermission = (role, permissions = []) =>
  permissions.some((permission) => hasPermission(role, permission));

export const isSuperAdmin = (role) =>
  normalizeRole(role) === ADMIN_ROLES.SUPER_ADMIN;

export const canManageUsers = (role) =>
  hasPermission(role, PERMISSIONS.USERS_MANAGE);

export const canPublishArticles = (role) =>
  hasPermission(role, PERMISSIONS.ARTICLES_PUBLISH);

export const canReviewArticles = (role) =>
  hasPermission(role, PERMISSIONS.ARTICLES_REVIEW);

export const canManageCategories = (role) =>
  hasPermission(role, PERMISSIONS.CATEGORIES_MANAGE);

// Compatibility helper retained for components written against earlier versions.
export const isEditor = (role) =>
  normalizeRole(role) === ADMIN_ROLES.CHIEF_EDITOR;
