
import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

import {
  adminLogout,
  getAdminDetails,
} from "../services/adminAuth";

import {
  getRoleLabel,
  hasPermission,
  PERMISSIONS,
} from "../services/adminPermissions";

const MENU = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
    permission: PERMISSIONS.DASHBOARD_VIEW,
  },
  {
    label: "News Management",
    path: "/admin/articles",
    permission: PERMISSIONS.ARTICLES_VIEW_ALL,
  },
  {
    label: "My Articles",
    path: "/admin/articles",
    permission: PERMISSIONS.ARTICLES_VIEW_OWN,
  },
  {
    label: "Add Article",
    path: "/admin/add-article",
    permission: PERMISSIONS.ARTICLES_CREATE,
  },
  {
    label: "Add International Article",
    path: "/admin/add-international-article",
    permission: PERMISSIONS.ARTICLES_CREATE_INTERNATIONAL,
  },
  {
    label: "Review Queue",
    path: "/admin/reviewer",
    permission: PERMISSIONS.ARTICLES_REVIEW,
  },
  {
    label: "Manage Admin",
    path: "/admin/users",
    permission: PERMISSIONS.USERS_MANAGE,
  },
  {
    label: "Categories",
    path: "/admin/categories",
    permission: PERMISSIONS.CATEGORIES_MANAGE,
  },
  {
    label: "My Translations",
    path: "/admin/translations",
    permission: PERMISSIONS.TRANSLATIONS_SUBMIT,
  },
  {
    label: "Translation Approval",
    path: "/admin/translations/review",
    permission: PERMISSIONS.TRANSLATIONS_APPROVE,
  },
  {
    label: "Social Media",
    path: "/admin/social-media",
    permission: PERMISSIONS.SOCIAL_VIEW,
  },
  {
    label: "Social Media Settings",
    path: "/admin/social-media/settings",
    permission: PERMISSIONS.SETTINGS_MANAGE,
  },
];

function AdminDashboard() {
  const admin = getAdminDetails();
  const navigate = useNavigate();
  const location = useLocation();

  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  // Open logout confirmation popup
  const handleLogoutClick = () => {
    setShowLogoutPopup(true);
  };

  // Cancel logout
  const handleCancelLogout = () => {
    setShowLogoutPopup(false);
  };

  // Confirm logout
  const handleConfirmLogout = () => {
    adminLogout();
    setShowLogoutPopup(false);
    navigate("/admin/login", { replace: true });
  };

  if (!admin) return null;

  const visibleMenu = MENU.filter((item) => {
    if (
      item.label === "My Articles" &&
      admin.role !== "reporter"
    ) {
      return false;
    }

    if (
      item.label === "News Management" &&
      admin.role === "reporter"
    ) {
      return false;
    }

    if (
      item.label === "My Translations" &&
      admin.role !== "language_editor"
    ) {
      return false;
    }

    return hasPermission(admin.role, item.permission);
  });

  return (
    <div className="min-h-screen bg-slate-100 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64">

        <h1 className="mb-1 text-2xl font-extrabold">
          DIGITALY
        </h1>

        <p className="mb-7 text-xs text-slate-400">
          Administration panel
        </p>

        {/* Admin Information */}
        <div className="mb-6 border-b border-slate-700 pb-5">
          <p className="font-semibold">
            {admin.name || "Admin"}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {getRoleLabel(admin.role)}
          </p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {visibleMenu.map((item) => {
            const active =
              location.pathname === item.path ||
              (
                item.path === "/admin/articles" &&
                location.pathname.startsWith("/admin/articles/")
              );

            return (
              <Link
                key={`${item.path}-${item.permission}`}
                to={item.path}
                className={`block cursor-pointer rounded-lg px-4 py-3 text-sm transition ${
                  active
                    ? "bg-red-700 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Top Header */}
        <header className="flex items-center justify-between gap-4 border-b bg-white px-5 py-4 shadow-sm md:px-8">

          {/* Page Heading */}
          <div>
            <h2 className="text-lg font-bold text-slate-800 md:text-xl">
              Admin Workspace
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Welcome, {admin.name || "Admin"}
            </p>
          </div>

          {/* Logout Button */}
          <button
            type="button"
            onClick={handleLogoutClick}
            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>

            Logout
          </button>

        </header>

        {/* Nested Page Content */}
        <div className="p-4 md:p-8">
          <Outlet />
        </div>

      </main>

      {/* Logout Confirmation Popup */}
      {showLogoutPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={handleCancelLogout}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Popup Icon */}
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </div>

            {/* Popup Content */}
            <h3
              id="logout-title"
              className="mb-2 text-center text-xl font-bold text-slate-800"
            >
              Confirm Logout
            </h3>

            <p className="mb-6 text-center text-sm leading-6 text-slate-500">
              Are you sure you want to log out of your DIGITALY Admin account?
            </p>

            {/* Popup Buttons */}
            <div className="flex justify-center gap-3">

              <button
                type="button"
                onClick={handleCancelLogout}
                className="cursor-pointer rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmLogout}
                className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Yes, Logout
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
