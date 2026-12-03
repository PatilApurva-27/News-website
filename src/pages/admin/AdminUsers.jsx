import { useCallback, useEffect, useState } from "react";
import useAdmin from "../../hooks/useAdmin";
import {
  getAllAdminAccounts,
  createAdminAccount,
  updateAdminAccount,
} from "../../services/adminAuth";
import { canManageUsers } from "../../services/adminPermissions";

const ROLES = [
  ["super_admin", "Super Admin"],
  ["chief_editor", "Chief Editor"],
  ["language_editor", "Language Editor"],
  ["reporter", "Reporter"],
  ["category_manager", "Category Manager"],
  ["reviewer", "Reviewer"],
];

const emptyForm = { name: "", email: "", password: "", role: "reporter" };

function AdminUsers() {
  const { admin } = useAdmin();
  const allowed = canManageUsers(admin?.role);
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    try {
      setAdmins(getAllAdminAccounts());
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load admin accounts.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { if (allowed) load(); else setLoading(false); }, [allowed, load]);

  const create = (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      setSaving(true);
      createAdminAccount(form, admin);
      setForm(emptyForm);
      setMessage("Admin account created.");
      load();
    } catch (err) {
      setError(err.message || "Unable to create admin account.");
    } finally {
      setSaving(false);
    }
  };

  const changeRole = (target, role) => {
    try {
      setError("");
      updateAdminAccount({ id: target.id, role }, admin);
      setMessage("Admin role updated.");
      load();
    } catch (err) {
      setError(err.message || "Unable to update role.");
    }
  };

  const toggleActive = (target) => {
    try {
      setError("");
      updateAdminAccount({ id: target.id, active: target.active === false }, admin);
      setMessage(target.active === false ? "Admin account activated." : "Admin account deactivated.");
      load();
    } catch (err) {
      setError(err.message || "Unable to update account status.");
    }
  };

  if (!allowed) return <div className="rounded-xl bg-red-50 p-6 text-red-700">Only the Super Admin can manage admin accounts.</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Admin Account Management</h1>
        <p className="mt-1 text-sm text-slate-500">Create admin accounts, assign roles and activate or deactivate access.</p>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {message && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}

      <form onSubmit={create} className="grid gap-4 rounded-xl border bg-white p-5 md:grid-cols-2">
        <h2 className="font-bold md:col-span-2">Create new admin</h2>
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="rounded-lg border p-3" />
        <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="rounded-lg border p-3" />
        <input required type="password" minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Temporary password (min. 8 characters)" className="rounded-lg border p-3" />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="rounded-lg border p-3">
          {ROLES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <button disabled={saving} className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white disabled:opacity-50 md:col-span-2">
          {saving ? "Creating..." : "Create admin account"}
        </button>
      </form>

      <section className="overflow-hidden rounded-xl border bg-white">
        <div className="flex items-center justify-between border-b p-5">
          <h2 className="font-bold">Admin accounts ({admins.length})</h2>
          <button onClick={load} className="rounded-lg border px-3 py-2 text-sm">Refresh</button>
        </div>
        {loading ? <p className="p-8 text-center text-slate-500">Loading...</p> :
          admins.length === 0 ? <p className="p-8 text-center text-slate-500">No admin accounts found.</p> :
          <div className="divide-y">
            {admins.map((item) => {
              const isSelf = String(item.id) === String(admin?.id);
              return (
                <div key={item.id} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.email}</p>
                    <p className={`mt-1 text-xs font-semibold ${item.active === false ? "text-red-600" : "text-green-700"}`}>
                      {item.active === false ? "Inactive" : "Active"} {isSelf ? "· You" : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select disabled={isSelf} value={item.role} onChange={(e) => changeRole(item, e.target.value)} className="rounded-lg border p-2 text-sm disabled:bg-slate-100">
                      {ROLES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </select>
                    <button disabled={isSelf} onClick={() => toggleActive(item)} className="rounded-lg border px-3 py-2 text-sm font-semibold disabled:opacity-40">
                      {item.active === false ? "Activate" : "Deactivate"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        }
      </section>

      <p className="text-xs leading-5 text-amber-700">
        Demo limitation: these accounts are stored in this browser's localStorage. Passwords are not securely hashed and changes are not shared across devices. Use a backend with hashed passwords and server-side role checks before production.
      </p>
    </div>
  );
}

export default AdminUsers;
