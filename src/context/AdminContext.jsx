import { createContext, useContext, useEffect, useState } from "react";
import { getAdminDetails } from "../services/adminAuth";

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(() => getAdminDetails());

  useEffect(() => {
    const refresh = () => setAdmin(getAdminDetails());
    window.addEventListener("digitaly-auth-change", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("digitaly-auth-change", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const updateAdmin = (nextAdmin) => setAdmin(nextAdmin || null);
  const clearAdmin = () => setAdmin(null);

  return (
    <AdminContext.Provider value={{ admin, updateAdmin, clearAdmin }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used inside AdminProvider.");
  }
  return context;
}
