import { getAdminDetails } from "../services/adminAuth";
import { getRoleLabel } from "../services/adminPermissions";

function AdminHome() {
  const admin = getAdminDetails();

  const descriptions = {
    super_admin: "Manage administrator accounts, permissions, articles and platform settings.",
    chief_editor: "Review submissions, coordinate reviewers and make final editorial decisions.",
    language_editor: "Open your assigned articles and submit accurate translations.",
    reporter: "Create stories, save drafts and track the progress of your submissions.",
    category_manager: "Maintain the news categories and subcategories used by the newsroom.",
    reviewer: "Review only the articles assigned to you and submit feedback to the Chief Editor.",
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
        {getRoleLabel(admin?.role)}
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">
        Welcome, {admin?.name || "Admin"}
      </h1>
      <p className="mt-3 max-w-2xl leading-7 text-slate-600">
        {descriptions[admin?.role] || "Welcome to the DIGITALY administration panel."}
      </p>
      <p className="mt-5 text-sm text-slate-500">
        Use the navigation panel to open the tools available for your role.
      </p>
    </section>
  );
}

export default AdminHome;
