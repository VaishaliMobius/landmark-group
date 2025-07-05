import React from 'react';
import usePermissions from '../hooks/usePermissions';

/**
 * Component that conditionally renders children based on user permissions
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render if user has permission
 * @param {string|string[]} props.requiredPermission - Permission(s) required to render children
 * @param {React.ReactNode} props.fallback - Component to render if user doesn't have permission (optional)
 */
const PermissionGuard = ({ children, requiredPermission, fallback = null }) => {
  const permissions = usePermissions();
  
  // Check if the user has the required permission
  const hasPermission = () => {
    if (Array.isArray(requiredPermission)) {
      return requiredPermission.some(permission => permissions[permission]);
    }
    return permissions[requiredPermission];
  };
  
  // Render children if user has permission, otherwise render fallback
  return hasPermission() ? children : fallback;
};

export default PermissionGuard;