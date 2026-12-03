
import { FiMenu, FiLogOut, FiUser } from "react-icons/fi";

function AdminHeader({ admin, onMenuClick, onLogout }) {
  const roleNames = {
    super_admin: "Super Admin",
    chief_editor: "Chief Editor",
    language_editor: "Language Editor",
    reporter: "Reporter / Author",
  };

  return (
    <header className="bg-white border-b border-gray-200 px-5 md:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-700"
          aria-label="Open sidebar"
        >
          <FiMenu size={24} />
        </button>

        <div>
          <h2 className="font-bold text-gray-800">
            Administration
          </h2>
          <p className="text-xs text-gray-500">
            Manage digitaly content
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold text-gray-800">
            {admin?.name}
          </p>
          <p className="text-xs text-red-800">
            {roleNames[admin?.role]}
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-red-100 text-red-800 flex items-center justify-center">
          <FiUser size={20} />
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-red-800 ml-2"
        >
          <FiLogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default AdminHeader;
