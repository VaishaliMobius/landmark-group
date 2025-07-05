import React from 'react';
import { ACTION_PERMISSIONS } from '../constants/permissionMatrix';
import { useAuthStore } from '../stores/authStore';

/**
 * A button component that is only enabled if the user has the required permission
 * 
 * @param {Object} props - Component props
 * @param {string} props.action - The action permission required
 * @param {React.ReactNode} props.children - Child components
 * @param {Function} props.onClick - Click handler
 * @param {string} props.className - Additional CSS classes
 * @param {boolean} props.hideIfNoPermission - Whether to hide the button if user doesn't have permission
 * @param {Object} props.rest - Additional props to pass to the button
 */
const PermissionButton = ({ 
  action, 
  children, 
  onClick, 
  className = "btn-primary", 
  hideIfNoPermission = false,
  ...rest 
}) => {
  const { user } = useAuthStore();
  
  // Check if user has permission for the action
  const hasPermission = user && ACTION_PERMISSIONS[action]?.includes(user.role);
  
  // If hideIfNoPermission is true and user doesn't have permission, don't render the button
  if (hideIfNoPermission && !hasPermission) {
    return null;
  }
  
  return (
    <button
      onClick={onClick}
      className={`${className} ${!hasPermission ? 'opacity-50 cursor-not-allowed' : ''}`}
      disabled={!hasPermission}
      title={!hasPermission ? "You don't have permission to perform this action" : ""}
      {...rest}
    >
      {children}
    </button>
  );
};

export default PermissionButton;