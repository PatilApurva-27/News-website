import { NavLink } from "react-router-dom";
import { hasPermission, PERMISSIONS } from "../../services/adminPermissions";

const items = [
  ["Dashboard", "/admin/dashboard", PERMISSIONS.DASHBOARD_VIEW],
  ["News Management", "/admin/articles", PERMISSIONS.ARTICLES_VIEW_ALL],
  ["My Articles", "/admin/articles", PERMISSIONS.ARTICLES_VIEW_OWN],
  ["Add Article", "/admin/add-article", PERMISSIONS.ARTICLES_CREATE],
  ["Add International Article", "/admin/add-international-article", PERMISSIONS.ARTICLES_CREATE_INTERNATIONAL],
  ["Review Queue", "/admin/reviewer", PERMISSIONS.ARTICLES_REVIEW],
  ["Manage Admin", "/admin/users", PERMISSIONS.USERS_MANAGE],
  ["Categories", "/admin/categories", PERMISSIONS.CATEGORIES_MANAGE],
  ["My Translations", "/admin/translations", PERMISSIONS.TRANSLATIONS_SUBMIT],
  ["Translation Approval", "/admin/translations/review", PERMISSIONS.TRANSLATIONS_APPROVE],
  ["Social Media", "/admin/social-media", PERMISSIONS.SOCIAL_VIEW],
];

function AdminSidebar({ role, open, onClose }) {
  const visible = items.filter(([label, , permission]) => {
    if (label === "My Articles" && role !== "reporter") return false;
    if (label === "News Management" && role === "reporter") return false;
    if (label === "My Translations" && role !== "language_editor") return false;
    return hasPermission(role, permission);
  });

  return (
    <>
      {open && <button aria-label="Close sidebar overlay" onClick={onClose} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-950 text-white transition-transform lg:static ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="border-b border-gray-800 px-6 py-7">
          <h2 className="text-xl font-bold">DIGITALY</h2>
          <p className="text-xs text-gray-400">Admin Panel</p>
        </div>
        <nav className="space-y-2 p-4">
          {visible.map(([label, path], index) => (
            <NavLink key={`${path}-${label}-${index}`} to={path} onClick={onClose}
              className={({ isActive }) => `block rounded-lg px-4 py-3 text-sm ${isActive ? "bg-red-800 text-white" : "text-gray-300 hover:bg-gray-800"}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
export default AdminSidebar;
