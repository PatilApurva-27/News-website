import { useAdmin as useAdminContext } from "../context/AdminContext";

export function useAdmin() {
  const { admin, updateAdmin, clearAdmin } = useAdminContext();
  return {
    admin,
    role: admin?.role || "",
    isLoggedIn: Boolean(admin),
    refreshAdmin: () => {
      // The context is refreshed by the auth-change event.
      return admin;
    },
    updateAdmin,
    clearAdmin,
  };
}

export default useAdmin;
