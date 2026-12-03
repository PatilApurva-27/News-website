import { Navigate, Outlet } from "react-router-dom";
import { getAdminDetails } from "../../services/adminAuth";
import { hasPermission } from "../../services/adminPermissions";

function RoleProtectedRoute({ permission, anyOf = [], children }) {
  const admin = getAdminDetails();
  const allowed = permission
    ? hasPermission(admin?.role, permission)
    : anyOf.some((item) => hasPermission(admin?.role, item));

  if (!admin) return <Navigate to="/admin/login" replace />;
  if (!allowed) return <Navigate to="/admin/unauthorized" replace />;

  return children || <Outlet />;
}

export default RoleProtectedRoute;
