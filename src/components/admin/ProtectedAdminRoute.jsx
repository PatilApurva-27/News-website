import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getAdminDetails } from "../../services/adminAuth";

function ProtectedAdminRoute() {
  const admin = getAdminDetails();
  const location = useLocation();

  if (!admin) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  if (admin.active === false) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedAdminRoute;
