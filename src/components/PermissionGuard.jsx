
import { hasPermission } from "../utils/rolePermissions";

function PermissionGuard({ role, permission, children, fallback = null }) {
  if (!hasPermission(role, permission)) {
    return fallback;
  }

  return children;
}

export default PermissionGuard;
