
import { Navigate, Outlet } from "react-router-dom";
import { getLoggedInUser } from "../../services/userAuthService";

function ProtectedUserRoute() {
  const user = getLoggedInUser();

  if (!user) {
    return <Navigate to="/user/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedUserRoute;
