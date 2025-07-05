import { useAuthStore, ROLES } from '../stores/authStore';

/**
 * Custom hook for checking detailed permissions in the procurement system
 * Provides granular permission checks based on user role
 */
const usePermissions = () => {
  const { user } = useAuthStore();
  
  // If no user, no permissions
  if (!user) {
    return {
      canCreateRequisition: false,
      canApproveRequisition: false,
      canCreatePO: false,
      canApprovePO: false,
      canReceiveGoods: false,
      canProcessInvoice: false,
      canApprovePayment: false,
      canManageVendors: false,
      canApproveVendors: false,
      canManageContracts: false,
      canViewPerformance: false,
      canCreateShipment: false,
      canManageDocuments: false,
      canManageExceptions: false,
      canManageCustoms: false,
      canAccessExecutiveDashboard: false,
      canAccessPredictiveAnalytics: false,
      canAccessSelfServiceBI: false,
      canManageUsers: false,
      canViewAuditLogs: false,
      userRole: null
    };
  }
  
  // Define permissions based on role
  const permissions = {
    // Procurement Process Permissions
    canCreateRequisition: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canApproveRequisition: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canCreatePO: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canApprovePO: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canReceiveGoods: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canProcessInvoice: [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR].includes(user.role),
    canApprovePayment: [ROLES.FINANCE_CONTROLLER, ROLES.ADMINISTRATOR].includes(user.role),
    
    // Vendor Management Permissions
    canManageVendors: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canApproveVendors: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canManageContracts: [ROLES.PROCUREMENT_OFFICER, ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canViewPerformance: [
      ROLES.PROCUREMENT_OFFICER, 
      ROLES.PROCUREMENT_MANAGER, 
      ROLES.ADMINISTRATOR,
      ROLES.VENDOR // Vendors can view their own performance
    ].includes(user.role),
    
    // Shipment Management Permissions
    canCreateShipment: [ROLES.ADMINISTRATOR].includes(user.role),
    canManageDocuments: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER].includes(user.role),
    canManageExceptions: [ROLES.ADMINISTRATOR, ROLES.PROCUREMENT_MANAGER].includes(user.role),
    canManageCustoms: [ROLES.ADMINISTRATOR].includes(user.role),
    
    // Analytics Permissions
    canAccessExecutiveDashboard: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canAccessPredictiveAnalytics: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR].includes(user.role),
    canAccessSelfServiceBI: [ROLES.PROCUREMENT_MANAGER, ROLES.ADMINISTRATOR, ROLES.VENDOR].includes(user.role),
    
    // Administration Permissions
    canManageUsers: [ROLES.ADMINISTRATOR].includes(user.role),
    canViewAuditLogs: [ROLES.ADMINISTRATOR, ROLES.FINANCE_CONTROLLER].includes(user.role),
    
    // Store the user role for reference
    userRole: user.role
  };
  
  // Add vendor-specific permissions
  if (user.role === ROLES.VENDOR) {
    return {
      ...permissions,
      // Vendor can create invoices but not process them
      canCreateInvoice: true,
      // Vendor can view their own orders
      canViewOrders: true,
      // Vendor can view their own contracts
      canViewContracts: true,
      // Vendor can update their own profile
      canUpdateProfile: true
    };
  }
  
  return permissions;
};

export default usePermissions;