import { useLocation } from 'react-router-dom';
import { useAuthStore, useHasAccess, ROLES } from '../stores/authStore';

/**
 * Custom hook for Role-Based Access Control functionality
 * Provides utilities for checking permissions and access rights
 */
const useRBAC = () => {
  const { user } = useAuthStore();
  const location = useLocation();
  const currentPath = location.pathname;
  
  /**
   * Check if the current user has a specific role
   * @param {string|string[]} roles - Role or array of roles to check against
   * @returns {boolean} - Whether the user has any of the specified roles
   */
  const hasRole = (roles) => {
    if (!user) return false;
    
    if (Array.isArray(roles)) {
      return roles.includes(user.role);
    }
    
    return user.role === roles;
  };
  
  /**
   * Check if the current user has access to a specific route
   * @param {string} route - Route to check access for
   * @returns {boolean} - Whether the user has access to the route
   */
  const canAccess = (route) => {
    return useHasAccess(route);
  };
  
  /**
   * Check if the current user has access to the current route
   * @returns {boolean} - Whether the user has access to the current route
   */
  const canAccessCurrentRoute = () => {
    return useHasAccess(currentPath);
  };
  
  /**
   * Check if the current user is an administrator
   * @returns {boolean} - Whether the user is an administrator
   */
  const isAdmin = () => {
    return hasRole(ROLES.ADMINISTRATOR);
  };
  
  /**
   * Check if the current user is a procurement manager
   * @returns {boolean} - Whether the user is a procurement manager
   */
  const isProcurementManager = () => {
    return hasRole(ROLES.PROCUREMENT_MANAGER);
  };
  
  /**
   * Check if the current user is a procurement officer
   * @returns {boolean} - Whether the user is a procurement officer
   */
  const isProcurementOfficer = () => {
    return hasRole(ROLES.PROCUREMENT_OFFICER);
  };
  
  /**
   * Check if the current user is a finance controller
   * @returns {boolean} - Whether the user is a finance controller
   */
  const isFinanceController = () => {
    return hasRole(ROLES.FINANCE_CONTROLLER);
  };
  
  /**
   * Check if the current user is a vendor
   * @returns {boolean} - Whether the user is a vendor
   */
  const isVendor = () => {
    return hasRole(ROLES.VENDOR);
  };
  
  return {
    hasRole,
    canAccess,
    canAccessCurrentRoute,
    isAdmin,
    isProcurementManager,
    isProcurementOfficer,
    isFinanceController,
    isVendor,
    currentPath,
    userRole: user?.role
  };
};

export default useRBAC;