// Backward-compatible exports. Keep one permission source of truth.
import {
  ADMIN_ROLES,
  PERMISSIONS,
  normalizeRole,
  hasPermission as checkPermission,
  getRolePermissions,
} from "../services/adminPermissions";

export const ROLES = {
  SUPER_ADMIN: ADMIN_ROLES.SUPER_ADMIN,
  CHIEF_EDITOR: ADMIN_ROLES.CHIEF_EDITOR,
  REVIEWER: ADMIN_ROLES.REVIEWER,
  REPORTER: ADMIN_ROLES.REPORTER,
  LANGUAGE_EDITOR: ADMIN_ROLES.LANGUAGE_EDITOR,
  CATEGORY_MANAGER: ADMIN_ROLES.CATEGORY_MANAGER,
};

export { PERMISSIONS, normalizeRole, getRolePermissions };

export const hasPermission = (role, permission) =>
  checkPermission(role, permission);

const routePermissionMap = {
  dashboard: PERMISSIONS.DASHBOARD_VIEW,
  users: PERMISSIONS.USERS_MANAGE,
  articles: PERMISSIONS.ARTICLES_VIEW_ALL,
  addArticle: PERMISSIONS.ARTICLES_CREATE,
  review: PERMISSIONS.ARTICLES_REVIEW,
  publish: PERMISSIONS.ARTICLES_PUBLISH,
  categories: PERMISSIONS.CATEGORIES_MANAGE,
  translations: PERMISSIONS.TRANSLATIONS_SUBMIT,
  translationReview: PERMISSIONS.TRANSLATIONS_APPROVE,
  social: PERMISSIONS.SOCIAL_VIEW,
  settings: PERMISSIONS.SETTINGS_MANAGE,
};

export const canAccessRoute = (role, route) => {
  const permission = routePermissionMap[route];
  return permission ? checkPermission(role, permission) : false;
};
